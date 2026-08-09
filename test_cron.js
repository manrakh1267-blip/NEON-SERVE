const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://scabvygsdaibzpoeonsm.supabase.co',
  process.env.SUPABASE_ANON_KEY || ''
);

async function checkRecentOrders() {
  console.log('Fetching latest 5 bookings overall...');
  const { data: orders, error: oErr } = await supabase
    .from('orders')
    .select('id, smName, status, assignedAt, createdAt, type')
    .order('createdAt', { ascending: false })
    .limit(5);

  if (oErr) {
    console.error('Error fetching orders:', oErr);
  } else {
    console.log(`Latest 5 orders:`);
    orders.forEach(o => {
      console.log(`\nOrder ${o.id}:`);
      console.log('  Service / Type:', o.type);
      console.log('  Technician:', o.smName);
      console.log('  Status:', o.status);
      console.log('  assignedAt:', o.assignedAt);
      console.log('  createdAt:', o.createdAt);
    });
  }
}
checkRecentOrders();
