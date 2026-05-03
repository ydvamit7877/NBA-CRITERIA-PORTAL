import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Criteria {
  id: string;
  title: string;
  description: string;
  total_marks: number;
  institute_marks: number;
  cutoff_info: string;
  requirements: string;
  created_at: string;
}

export interface Inquiry {
  name: string;
  email: string;
  phone?: string;
  criteria_id?: string;
  message?: string;
}

export interface ChatbotResponse {
  id: string;
  keywords: string[];
  response: string;
  category: string;
}
