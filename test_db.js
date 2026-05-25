const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://scabvygsdaibzpoeonsm.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE');

async function test() {
  // Get full error from the most recent run of jobid 5
  const { data, error } = await supabase
    .from('cron.job_run_details')
    .select('*')
    .eq('jobid', 5)
    .order('start_time', { ascending: false })
    .limit(1);
  
  if (error) console.log('Query error:', error);
  else console.log('Full run details:', JSON.stringify(data, null, 2));
}
test();