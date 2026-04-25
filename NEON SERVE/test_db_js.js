const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://scabvygsdaibzpoeonsm.supabase.co', 'sb_publishable_WtAJ5x-2LpPv4NjYcUobQg_OkKYUO3k');

async function test() {
  const { data, error } = await supabase.from('servicemen').update({ email: 'manrakh327@gmail.com' }).ilike('id', 'NS-EL-885').select();
  console.log('Result:', data);
  if (error) console.log('Error:', error);
}
test();