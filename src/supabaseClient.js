import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://cdlrvzbjkhvpwqvermiz.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkbHJ2emJqa2h2cHdxdmVybWl6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NzU1NDMsImV4cCI6MjA5MzA1MTU0M30.wTNew0kXQERuD-Vnt2tq0oYCSCQklEFQMo29RgS-sxY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
