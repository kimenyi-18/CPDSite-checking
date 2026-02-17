
import { supabase } from '@/lib/supabase';
import { uploadFileToSupabase, deleteFileFromSupabase } from './supabaseStorage';

export interface Report {
  id?: string;
  title: string;
  content: string;
  created_at: string;
  file_url?: string;
  file_name?: string;
  file_path?: string;
}

/**
 * Fetches all reports from Supabase database
 * @returns Promise with array of reports
 */
export const fetchReportsFromSupabase = async (): Promise<Report[]> => {
  try {
    console.log('Fetching reports from Supabase...');
    
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching reports from Supabase:', error);
      throw new Error(error.message);
    }

    console.log('Reports fetched successfully:', data);
    return data || [];
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
};

/**
 * Creates a new report with optional file upload
 * @param reportData - Object containing title and content
 * @param file - Optional file to upload
 * @returns Promise with created report data
 */
export const createReportInSupabase = async (
  reportData: { title: string; content: string },
  file?: File
): Promise<Report> => {
  try {
    console.log('Creating report in Supabase:', reportData);

    let fileData = null;
    
    // Upload file to Supabase Storage if provided
    if (file) {
      console.log('Uploading file for report:', file.name);
      fileData = await uploadFileToSupabase(file);
    }

    // Insert report data into Supabase database
    const reportToInsert = {
      title: reportData.title,
      content: reportData.content,
      file_url: fileData?.fileUrl,
      file_name: fileData?.fileName,
      file_path: fileData?.filePath,
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('reports')
      .insert([reportToInsert])
      .select()
      .single();

    if (error) {
      console.error('Error creating report in Supabase:', error);
      // If database insert fails but file was uploaded, clean up the file
      if (fileData?.filePath) {
        try {
          await deleteFileFromSupabase(fileData.filePath);
        } catch (cleanupError) {
          console.error('Error cleaning up uploaded file:', cleanupError);
        }
      }
      throw new Error(error.message);
    }

    console.log('Report created successfully:', data);
    return data;
  } catch (error) {
    console.error('Error creating report:', error);
    throw error;
  }
};

/**
 * Deletes a report and its associated file
 * @param reportId - ID of the report to delete
 * @returns Promise indicating success
 */
export const deleteReportFromSupabase = async (reportId: string): Promise<{ message: string }> => {
  try {
    console.log('Deleting report from Supabase:', reportId);

    // First, get the report to check if it has an associated file
    const { data: report, error: fetchError } = await supabase
      .from('reports')
      .select('file_path')
      .eq('id', reportId)
      .single();

    if (fetchError) {
      console.error('Error fetching report for deletion:', fetchError);
      throw new Error(fetchError.message);
    }

    // Delete the file from storage if it exists
    if (report?.file_path) {
      try {
        await deleteFileFromSupabase(report.file_path);
        console.log('File deleted from storage');
      } catch (fileError) {
        console.error('Error deleting file from storage:', fileError);
        // Continue with report deletion even if file deletion fails
      }
    }

    // Delete the report from database
    const { error: deleteError } = await supabase
      .from('reports')
      .delete()
      .eq('id', reportId);

    if (deleteError) {
      console.error('Error deleting report from database:', deleteError);
      throw new Error(deleteError.message);
    }

    console.log('Report deleted successfully');
    return { message: 'Report deleted successfully' };
  } catch (error) {
    console.error('Error deleting report:', error);
    throw error;
  }
};
