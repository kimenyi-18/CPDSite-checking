
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mxojonwvzbyngobywtja.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14b2pvbnd2emJ5bmdvYnl3dGphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkwMzcyOTksImV4cCI6MjA2NDYxMzI5OX0.tVa5oL0KQ0LdW2dm8hAzh5kqc14x3ejiRe7PrQeVbIs';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const STORAGE_BUCKET = 'cpd-files';
