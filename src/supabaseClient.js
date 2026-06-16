import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qeiwvfxjmyhswtpsubyy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlaXd2ZnhqbXloc3d0cHN1Ynl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTMwODMsImV4cCI6MjA5NjQ4OTA4M30.bbfOtTHL6lx3VGxgb-PZAqhwSTfyWrc-SsN4WVwD2yA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)