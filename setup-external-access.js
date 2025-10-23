const { networkInterfaces } = require('os');

console.log('🌐 Finding your computer\'s IP address...\n');

const interfaces = networkInterfaces();
let localIP = null;

// Find the first non-internal IPv4 address
for (const name of Object.keys(interfaces)) {
  for (const iface of interfaces[name]) {
    if (iface.family === 'IPv4' && !iface.internal) {
      localIP = iface.address;
      break;
    }
  }
  if (localIP) break;
}

if (localIP) {
  console.log('✅ Your computer\'s IP address is:', localIP);
  console.log('\n📋 External Access URLs:');
  console.log(`Frontend: http://${localIP}:5173`);
  console.log(`Backend: http://${localIP}:3000`);
  console.log(`Signaling: http://${localIP}:3001`);
  console.log('\n🔗 Room sharing URLs:');
  console.log(`Create room: http://${localIP}:5173/meet`);
  console.log(`Join room: http://${localIP}:5173/join/ROOM_NAME`);
  console.log('\n📱 For external users:');
  console.log(`Send them this link: http://${localIP}:5173/join/your-room-name`);
  console.log('\n⚠️  Important Notes:');
  console.log('1. Make sure your firewall allows connections on ports 3000, 3001, 5173');
  console.log('2. External users need to be on the same network or you need port forwarding');
  console.log('3. For internet access, consider using ngrok or deploying to cloud');
} else {
  console.log('❌ Could not find your IP address');
  console.log('Try running: ipconfig (Windows) or ifconfig (Mac/Linux)');
}

console.log('\n🚀 Next steps:');
console.log('1. Start your signaling server: cd backend && node signaling-server.js');
console.log('2. Start your backend: cd backend && npm run dev');
console.log('3. Start your frontend: cd client && npm run dev');
console.log('4. Test locally: http://localhost:5173/meet');
console.log('5. Test externally: http://' + (localIP || 'YOUR_IP') + ':5173/meet');
