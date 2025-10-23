const https = require('https');

console.log('🔍 Getting ngrok URLs...\n');

// Function to get ngrok URLs
function getNgrokUrls() {
  const options = {
    hostname: 'localhost',
    port: 4040,
    path: '/api/tunnels',
    method: 'GET'
  };

  const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const tunnels = JSON.parse(data);
        const publicTunnels = tunnels.tunnels.filter(tunnel => tunnel.proto === 'https');
        
        if (publicTunnels.length > 0) {
          console.log('✅ Found ngrok tunnels:');
          publicTunnels.forEach((tunnel, index) => {
            console.log(`\nTunnel ${index + 1}:`);
            console.log(`Public URL: ${tunnel.public_url}`);
            console.log(`Local URL: ${tunnel.config.addr}`);
            console.log(`Name: ${tunnel.name || 'unnamed'}`);
          });
          
          console.log('\n📋 For your friend to join:');
          const frontendTunnel = publicTunnels.find(t => t.config.addr.includes('5173'));
          if (frontendTunnel) {
            console.log(`Share this link: ${frontendTunnel.public_url}/join/ROOM_NAME`);
          }
        } else {
          console.log('❌ No ngrok tunnels found');
          console.log('Make sure ngrok is running: ngrok http 5173');
        }
      } catch (error) {
        console.log('❌ Error parsing ngrok response:', error.message);
        console.log('Make sure ngrok is running: ngrok http 5173');
      }
    });
  });

  req.on('error', (error) => {
    console.log('❌ Cannot connect to ngrok API');
    console.log('Make sure ngrok is running: ngrok http 5173');
    console.log('Error:', error.message);
  });

  req.end();
}

getNgrokUrls();
