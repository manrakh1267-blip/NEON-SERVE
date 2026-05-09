const https = require('https');
https.get('https://neon-serve.vercel.app/serviceman', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const start = data.indexOf('id="panel-pg-jobs"');
    console.log(data.substring(start, start + 500));
  });
});
