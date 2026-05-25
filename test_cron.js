const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://scabvygsdaibzpoeonsm.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE');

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
