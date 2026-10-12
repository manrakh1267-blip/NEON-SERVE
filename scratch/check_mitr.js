const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function main() {
  console.log("Fetching neon_mitrs...");
  const { data, error } = await supabase
    .from('neon_mitrs')
    .select('*');

  if (error) {
    console.error("Error fetching mitrs:", error);
    return;
  }

  console.log(`Found ${data.length} mitrs:`);
  data.forEach(m => {
    console.log(`Mitr ID: ${m.id}, Name: ${m.name}, Phone: ${m.phone}, Village: ${m.village}, UPI: ${m.upi_id}`);
  });
}

main();
