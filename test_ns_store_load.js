global.window = {
  supabase: {
    createClient: () => ({
      from: () => ({
        select: () => ({})
      })
    })
  }
};
try {
  require('./ns-store.js');
  console.log('ns-store.js loaded successfully!');
} catch (e) {
  console.error('Error loading ns-store.js:', e);
}
