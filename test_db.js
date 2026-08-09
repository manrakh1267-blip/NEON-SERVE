const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://scabvygsdaibzpoeonsm.supabase.co',
  process.env.SUPABASE_ANON_KEY || ''
);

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