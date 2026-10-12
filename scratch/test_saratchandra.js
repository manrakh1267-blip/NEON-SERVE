const https = require('https');

function getHTTPS(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch(e) {
          resolve({ status: res.statusCode, error: e.message, data });
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function main() {
  const pin = '395006';
  console.log(`Testing pincode.saratchandra.in for pincode ${pin}...`);
  try {
    const res = await getHTTPS(`https://pincode.saratchandra.in/api/pincode/${pin}`);
    console.log("Status:", res.status);
    console.log("Body:", JSON.stringify(res.body).slice(0, 300));
  } catch (e) {
    console.log("Error:", e.message);
  }
}

main();
