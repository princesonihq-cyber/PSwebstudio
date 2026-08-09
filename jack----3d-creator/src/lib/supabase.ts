import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://pvfcvturcmmxnthyouxc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2ZmN2dHVyY21tbXhuaHlvdXhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjM4Mjc3MDgsImV4cCI6MjAzOTQwMzcwOH0.h4q6wvvP4eZqCZ0V6VKJ6dVf8Uz0zP8nQyZ5hJ2qKEI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
