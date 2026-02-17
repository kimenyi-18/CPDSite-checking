
import { supabase, STORAGE_BUCKET } from '@/lib/supabase';
import { getSupabaseSession, getSupabaseUserId } from './authService';

export interface UploadResult {
  fileUrl: string;
  fileName: string;
  filePath: string;
  supabaseUserId: string;
}

/**
 * Uploads a file to Supabase Storage
 * @param file - The file to upload
 * @param fileName - Optional custom filename, if not provided uses original name with timestamp
 * @returns Promise with upload result containing public URL and file info
 */
export const uploadFileToSupabase = async (file: File, fileName?: string): Promise<UploadResult> => {
  try {
    // Check authentication using stored session
    const session = getSupabaseSession();
    const supabaseUserId = getSupabaseUserId();
    
    if (!session || !supabaseUserId) {
      console.error('No valid Supabase session found');
      throw new Error('User must be authenticated to upload files');
    }
    
    console.log('Authenticated user for upload:', supabaseUserId);

    // Validate file
    if (!file || file.size === 0) {
      throw new Error('Invalid file provided');
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new Error('File size exceeds 10MB limit');
    }

    // Generate unique filename with timestamp to avoid conflicts
    const timestamp = Date.now();
    const fileExtension = file.name.split('.').pop();
    const finalFileName = fileName || `${timestamp}-${file.name}`;
    // Include user ID in file path for better organization
    const filePath = `reports/${supabaseUserId}/${finalFileName}`;

    console.log('Uploading file to Supabase:', {
      bucket: STORAGE_BUCKET,
      filePath,
      fileSize: file.size,
      fileType: file.type,
      supabaseUserId
    });

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('Supabase upload error:', uploadError);
      
      // Provide more specific error messages
      if (uploadError.message.includes('row-level security policy')) {
        throw new Error('Upload permission denied. Please contact administrator to configure storage policies.');
      } else if (uploadError.message.includes('Duplicate')) {
        throw new Error('A file with this name already exists. Please rename your file.');
      } else if (uploadError.message.includes('payload too large')) {
        throw new Error('File too large. Maximum size is 10MB.');
      }
      
      throw new Error(`Upload failed: ${uploadError.message}`);
    }

    console.log('File uploaded successfully:', uploadData);

    // Get public URL for the uploaded file
    const { data: urlData } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(filePath);

    if (!urlData?.publicUrl) {
      throw new Error('Failed to get public URL for uploaded file');
    }

    console.log('Public URL generated:', urlData.publicUrl);

    return {
      fileUrl: urlData.publicUrl,
      fileName: finalFileName,
      filePath: filePath,
      supabaseUserId: supabaseUserId
    };
  } catch (error) {
    console.error('Error uploading file to Supabase:', error);
    throw error;
  }
};

/**
 * Deletes a file from Supabase Storage
 * @param filePath - The path of the file to delete
 * @returns Promise indicating success or failure
 */
export const deleteFileFromSupabase = async (filePath: string): Promise<void> => {
  try {
    // Check authentication using stored session
    const session = getSupabaseSession();
    const supabaseUserId = getSupabaseUserId();
    
    if (!session || !supabaseUserId) {
      console.error('No valid Supabase session found');
      throw new Error('User must be authenticated to delete files');
    }

    console.log('Deleting file from Supabase:', filePath);

    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .remove([filePath]);

    if (error) {
      console.error('Supabase delete error:', error);
      throw new Error(`Delete failed: ${error.message}`);
    }

    console.log('File deleted successfully from Supabase');
  } catch (error) {
    console.error('Error deleting file from Supabase:', error);
    throw error;
  }
};

/**
 * Gets the public URL for a file in Supabase Storage
 * @param filePath - The path of the file
 * @returns The public URL of the file
 */
export const getFilePublicUrl = (filePath: string): string => {
  const { data } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(filePath);
  
  return data.publicUrl;
};
