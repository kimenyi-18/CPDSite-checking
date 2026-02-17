import { supabase } from '@/lib/supabase';
import axios from 'axios';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  supabaseUserId: string; // Add Supabase user ID for uploads
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface UpdateProfileData {
  name: string;
  email: string;
}

interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

const API_BASE_URL = 'https://dashboard-cpsl.onrender.com/api';

export const login = async (credentials: LoginCredentials): Promise<User> => {
  try {
    console.log('Step 1: Authenticating with MongoDB backend:', credentials.email);
    
    // First, authenticate with your MongoDB backend
    const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
    const { token, user: mongoUser } = response.data;
    
    console.log('MongoDB authentication successful:', mongoUser.email);

    // Step 2: Create or sign in the user with Supabase using the same credentials
    console.log('Step 2: Creating Supabase session for authenticated user');
    
    let supabaseUser;
    let supabaseSession;

    // Try to sign in with Supabase first
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (signInError && signInError.message.includes('Invalid login credentials')) {
      // User doesn't exist in Supabase, create them
      console.log('User not found in Supabase, creating account...');
      
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          data: {
            name: mongoUser.name,
            role: mongoUser.role
          }
        }
      });

      if (signUpError) {
        console.error('Failed to create Supabase user:', signUpError);
        throw new Error('Failed to sync with Supabase authentication');
      }

      supabaseUser = signUpData.user;
      supabaseSession = signUpData.session;
    } else if (signInError) {
      console.error('Supabase authentication error:', signInError);
      throw new Error('Failed to sync with Supabase authentication');
    } else {
      supabaseUser = signInData.user;
      supabaseSession = signInData.session;
    }

    if (!supabaseUser || !supabaseSession) {
      throw new Error('Failed to establish Supabase session');
    }

    console.log('Supabase session created successfully:', supabaseUser.id);

    // Create unified user object with both MongoDB and Supabase data
    const user: User = {
      id: mongoUser.id, // Keep MongoDB ID as primary
      supabaseUserId: supabaseUser.id, // Store Supabase ID for uploads
      name: mongoUser.name,
      email: mongoUser.email,
      role: mongoUser.role,
    };

    // Store both sessions for different purposes
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('mongodb_token', token); // For MongoDB API calls
    localStorage.setItem('supabase_session', JSON.stringify(supabaseSession)); // For Supabase operations
    
    console.log('Authentication complete - both systems synchronized');
    return user;
  } catch (error) {
    console.error('Login error:', error);
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Authentication failed');
    }
    throw error;
  }
};

export const logout = async (): Promise<void> => {
  try {
    console.log('Logging out from both systems...');
    
    // Logout from Supabase
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Supabase logout error:', error);
    }
    
    // Clear all stored data
    localStorage.removeItem('user');
    localStorage.removeItem('mongodb_token');
    localStorage.removeItem('supabase_session');
    console.log('Logout successful from both systems');
  } catch (error) {
    console.error('Logout error:', error);
    // Still clear local storage even if logout fails
    localStorage.removeItem('user');
    localStorage.removeItem('mongodb_token');
    localStorage.removeItem('supabase_session');
  }
};

export const isAuthenticated = (): boolean => {
  // Check both MongoDB token and Supabase session
  const localUser = localStorage.getItem('user');
  const mongoToken = localStorage.getItem('mongodb_token');
  const supabaseSession = localStorage.getItem('supabase_session');
  return !!(localUser && mongoToken && supabaseSession);
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

export const getMongoToken = (): string | null => {
  return localStorage.getItem('mongodb_token');
};

export const getSupabaseSession = () => {
  const sessionStr = localStorage.getItem('supabase_session');
  return sessionStr ? JSON.parse(sessionStr) : null;
};

export const getSupabaseUserId = (): string | null => {
  const user = getCurrentUser();
  return user?.supabaseUserId || null;
};

export const updateProfile = async (data: UpdateProfileData): Promise<User> => {
  try {
    const mongoToken = getMongoToken();
    if (!mongoToken) {
      throw new Error('No authentication token found');
    }

    // Update profile in MongoDB backend
    const response = await axios.put(`${API_BASE_URL}/auth/profile`, data, {
      headers: {
        'Authorization': `Bearer ${mongoToken}`
      }
    });

    const updatedMongoUser = response.data;

    // Also update in Supabase
    const { data: supabaseData, error } = await supabase.auth.updateUser({
      email: data.email,
      data: { 
        name: data.name 
      }
    });

    if (error) {
      console.error('Failed to update Supabase profile:', error);
      // Continue anyway since MongoDB update succeeded
    }

    const updatedUser: User = {
      id: updatedMongoUser.id || updatedMongoUser._id,
      supabaseUserId: supabaseData?.user?.id || getSupabaseUserId() || '',
      name: data.name,
      email: data.email,
      role: updatedMongoUser.role,
    };

    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  } catch (error) {
    console.error('Update profile error:', error);
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to update profile');
    }
    throw error;
  }
};

export const changePassword = async (data: ChangePasswordData): Promise<void> => {
  try {
    const mongoToken = getMongoToken();
    if (!mongoToken) {
      throw new Error('No authentication token found');
    }

    // Change password in MongoDB backend
    await axios.put(`${API_BASE_URL}/auth/change-password`, data, {
      headers: {
        'Authorization': `Bearer ${mongoToken}`
      }
    });

    // Also update in Supabase
    const { error } = await supabase.auth.updateUser({
      password: data.newPassword
    });

    if (error) {
      console.error('Failed to update Supabase password:', error);
      // Continue anyway since MongoDB update succeeded
    }
  } catch (error) {
    console.error('Change password error:', error);
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to change password');
    }
    throw error;
  }
};

// Initialize auth state on app load
export const initializeAuth = async (): Promise<User | null> => {
  try {
    const storedUser = localStorage.getItem('user');
    const mongoToken = localStorage.getItem('mongodb_token');
    const supabaseSessionStr = localStorage.getItem('supabase_session');

    if (!storedUser || !mongoToken || !supabaseSessionStr) {
      console.log('No complete authentication state found');
      return null;
    }

    // Verify Supabase session is still valid
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session) {
      console.log('Supabase session invalid, clearing auth state');
      localStorage.removeItem('user');
      localStorage.removeItem('mongodb_token');
      localStorage.removeItem('supabase_session');
      return null;
    }

    const user = JSON.parse(storedUser);
    console.log('Authentication state restored for user:', user.email);
    return user;
  } catch (error) {
    console.error('Initialize auth error:', error);
    return null;
  }
};

/**
 * NEW FUNCTION
 * Generate a public URL for any file in the 'cpd-files' Supabase storage bucket.
 * Anyone can view the file via this URL without authentication,
 * **if you have set the bucket policy to public read in Supabase.**
 * 
 * @param filePath The file path inside the bucket, e.g.
 * 'reports/7f4f9f7b-2e9f-454a-9526-3dcb66725f0/1749046563064-Transcript_27463.pdf'
 * @returns The full public URL to access the file.
 */
export const getPublicFileUrl = (filePath: string): string => {
  const supabaseUrl = 'https://mxojonwvzbyngobywtja.supabase.co'; // Replace with your actual project URL

  // Encode URI component to safely handle spaces/special characters
  return `${supabaseUrl}/storage/v1/object/public/cpd-files/${encodeURIComponent(filePath)}`;
};
