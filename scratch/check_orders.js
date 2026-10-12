const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function main() {
  console.log("Fetching recent orders...");
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('createdAt', { ascending: false })
    .limit(10);

  if (error) {
    console.error("Error fetching orders:", error);
    return;
  }

  console.log(`Found ${data.length} recent orders:`);
  data.forEach(o => {
    console.log(`Order ID: ${o.id}, Pincode: ${o.pincode}, Neon Mitr ID: ${o.neon_mitr_id}, Customer: ${o.customerName}, Status: ${o.status}`);
  });
}

main();
