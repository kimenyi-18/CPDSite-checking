import { 
  fetchReportsFromSupabase, 
  createReportInSupabase, 
  deleteReportFromSupabase,
  Report as SupabaseReport 
} from './supabaseReportsService';

// Keep the same interface for backward compatibility
export interface Report {
  _id?: string;
  id?: string;
  title: string;
  content: string;
  createdAt: string;
  created_at?: string;
  fileUrl?: string;
  fileName?: string;
  file_url?: string;
  file_name?: string;
}

// Transform Supabase report format to match existing interface
const transformReport = (supabaseReport: SupabaseReport): Report => ({
  _id: supabaseReport.id,
  id: supabaseReport.id,
  title: supabaseReport.title,
  content: supabaseReport.content,
  createdAt: supabaseReport.created_at,
  created_at: supabaseReport.created_at,
  fileUrl: supabaseReport.file_url,
  fileName: supabaseReport.file_name,
  file_url: supabaseReport.file_url,
  file_name: supabaseReport.file_name
});

// Get all reports
export const fetchReports = async (): Promise<Report[]> => {
  try {
    const supabaseReports = await fetchReportsFromSupabase();
    return supabaseReports.map(transformReport);
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch reports');
  }
};

// Delete a report
export const deleteReport = async (reportId: string): Promise<{ message: string }> => {
  try {
    return await deleteReportFromSupabase(reportId);
  } catch (error) {
    console.error('Error deleting report:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to delete report'
    );
  }
};

// Create a new report with file
export const createReport = async (formData: FormData): Promise<Report> => {
  try {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const file = formData.get('file') as File | null;

    if (!title) {
      throw new Error('Title is required');
    }

    const reportData = { title, content };
    const supabaseReport = await createReportInSupabase(reportData, file || undefined);
    
    return transformReport(supabaseReport);
  } catch (error) {
    console.error('Error creating report:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to create report. Please try again.'
    );
  }
};
