const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://scabvygsdaibzpoeonsm.supabase.co', 'sb_publishable_WtAJ5x-2LpPv4NjYcUobQg_OkKYUO3k');

async function test() {
  const { data: list, error: errList } = await supabase.from('servicemen').select('*').limit(5);
  console.log('Sample servicemen IDs and fields:');
  list.forEach(sm => {
    console.log(`- ID: ${sm.id}, Name: ${sm.name}, pincs: ${JSON.stringify(sm.pincs)}, slots: ${JSON.stringify(sm.slots)}`);
  });

  const anupam = list.find(s => s.name.includes('Anupam') || s.id === '426145128');
  const targetId = anupam ? anupam.id : list[0].id;
  console.log(`Testing update on ID: ${targetId}`);

  const { data: updateRes, error: updateErr } = await supabase
    .from('servicemen')
    .update({ pincs: ['395006', '395010'], slots: ['10:00 AM', '02:00 PM'] })
    .eq('id', targetId)
    .select();

  if (updateErr) {
    console.log('Update Error:', updateErr);
  } else {
    console.log('Update Success:', updateRes);
  }
}
test();