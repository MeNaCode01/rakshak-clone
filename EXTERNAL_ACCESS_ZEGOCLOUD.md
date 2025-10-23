# 🌐 How to Let Others Join Your ZegoCloud Video Calls

## 📋 Quick Overview

Your video calls use **ZegoCloud**, which works entirely in the browser. No backend server needed for video! 🎉

---

## 🏠 **Option 1: Testing on Same Network (WiFi)**

Perfect for quick local testing with family/friends on the same WiFi.

### **Setup:**

1. **Find your local IP address:**

   ```powershell
   # Run in PowerShell:
   ipconfig

   # Look for "IPv4 Address" under your WiFi adapter
   # Example: 192.168.1.100
   ```

2. **Start your dev server:**

   ```bash
   cd client
   npm run dev
   ```

3. **Access from other devices on same WiFi:**

   - **Your computer:** `http://localhost:5173/meet`
   - **Others' laptops:** `http://192.168.1.100:5173/meet` (use YOUR IP)

4. **Share a room:**
   - You: Enter room ID "meeting-123" → Join
   - Others: Go to `http://192.168.1.100:5173/meet` → Enter same room ID "meeting-123" → Join
   - ✅ You're now in the same video call!

**Limitations:** Only works on same WiFi network

---

## 🌍 **Option 2: Use ngrok (Internet Access)**

Perfect for remote participants anywhere in the world.

### **What is ngrok?**

Creates a public HTTPS URL that tunnels to your localhost. Free and easy!

### **Setup:**

1. **Install ngrok** (if not already):

   - Download: https://ngrok.com/download
   - Extract and add to PATH, or use from download folder

2. **Start your app:**

   ```bash
   cd client
   npm run dev
   # App runs on http://localhost:5173
   ```

3. **In a new terminal, start ngrok:**

   ```bash
   ngrok http 5173
   ```

4. **Copy the public URL:**

   ```
   Forwarding  https://abc-123-xyz.ngrok-free.app -> http://localhost:5173
   ```

   Copy the HTTPS URL: `https://abc-123-xyz.ngrok-free.app`

5. **Share with participants:**
   - **Your link:** `https://abc-123-xyz.ngrok-free.app/meet`
   - **Direct room link:** `https://abc-123-xyz.ngrok-free.app/room/meeting-123`

### **Usage:**

**You (Host):**

1. Open: `https://abc-123-xyz.ngrok-free.app/meet`
2. Enter room ID: "doctor-visit-oct23"
3. Join the call

**Others (Participants):**

1. Open the link you shared: `https://abc-123-xyz.ngrok-free.app/meet`
2. Enter same room ID: "doctor-visit-oct23"
3. Join the call
4. ✅ You're connected!

**OR use direct room link:**

- Share: `https://abc-123-xyz.ngrok-free.app/room/doctor-visit-oct23`
- They click and join instantly!

### **Important Notes:**

- ✅ ngrok URL changes each time you restart ngrok
- ✅ Free tier has some limitations (bandwidth, connections)
- ✅ Works anywhere in the world
- ✅ HTTPS required for camera/microphone access (ngrok provides this)

---

## 🚀 **Option 3: Deploy to Production (Best for Real Use)**

For permanent, reliable access. Free hosting options:

### **A. Deploy to Vercel (Recommended - 5 minutes)**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from client folder
cd client
vercel

# Follow prompts:
# - Select "yes" to setup and deploy
# - Choose default settings
# - Get your production URL: https://your-app.vercel.app
```

**Result:** Permanent URL like `https://rakshak-health.vercel.app`

Share with anyone: `https://rakshak-health.vercel.app/meet`

### **B. Deploy to Netlify**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
cd client
npm run build
netlify deploy --prod

# Follow prompts and get your URL
```

### **C. Deploy to Railway**

1. Go to https://railway.app
2. Connect your GitHub repo
3. Select the `client` folder as root
4. Deploy automatically
5. Get your production URL

---

## 🎯 **Quick Comparison**

| Method         | Best For          | Pros                 | Cons                |
| -------------- | ----------------- | -------------------- | ------------------- |
| **Same WiFi**  | Quick local tests | Free, instant        | Same network only   |
| **ngrok**      | Remote testing    | Works anywhere, free | URL changes, limits |
| **Production** | Real usage        | Permanent, fast      | Requires deployment |

---

## 🔧 **Troubleshooting**

### **Issue: Camera/Microphone not working**

- ✅ Must use HTTPS (localhost or ngrok/production)
- ✅ Grant browser permissions when prompted
- ✅ Check browser settings

### **Issue: Can't connect to video call**

- ✅ Check ZegoCloud credentials in `.env`
- ✅ Ensure internet connection
- ✅ Try different browser (Chrome recommended)
- ✅ Check firewall isn't blocking

### **Issue: ngrok URL not working**

- ✅ Make sure dev server is running (`npm run dev`)
- ✅ Verify ngrok is tunneling to correct port (5173)
- ✅ Check ngrok free tier limits

---

## 📱 **Complete Example Flow**

### **Scenario: Doctor wants to video call with patient**

**Using ngrok:**

1. **Doctor (You):**

   ```bash
   # Terminal 1: Start app
   cd client
   npm run dev

   # Terminal 2: Start ngrok
   ngrok http 5173
   # Copy URL: https://abc-123.ngrok-free.app
   ```

2. **Share with patient:**

   - WhatsApp/SMS: "Join my clinic: https://abc-123.ngrok-free.app/meet"
   - Tell them room ID: "patient-john-oct23"

3. **Patient:**

   - Opens link: https://abc-123.ngrok-free.app/meet
   - Enters room ID: "patient-john-oct23"
   - Clicks Join
   - ✅ Video call starts!

4. **Both can:**
   - See each other's video
   - Talk via audio
   - Share screen
   - Use chat features
   - Record meeting (if configured)

---

## 🎓 **Pro Tips**

1. **Use memorable room IDs:** `doctor-john-2pm` instead of `abc123xyz`
2. **Share direct room links:** `https://your-url.com/room/meeting-id` skips the input step
3. **Test before important calls:** Do a quick test with a friend first
4. **Check audio/video first:** Click the ZegoCloud preview before joining
5. **Keep ngrok terminal open:** Closing it stops external access

---

## 🆘 **Need Help?**

1. **ZegoCloud Issues:** Check `ZEGOCLOUD_TROUBLESHOOTING.md`
2. **Deployment Issues:** Check service-specific docs (Vercel, Netlify, Railway)
3. **ngrok Issues:** Visit https://ngrok.com/docs

---

## 🔒 **Security Notes**

- 🔒 ZegoCloud provides end-to-end encryption
- 🔒 Room IDs act as passwords - don't share publicly
- 🔒 Use complex room IDs for sensitive calls
- 🔒 ngrok URLs are temporary and expire
- 🔒 Production deployments should use environment variables for credentials

---

**Ready to connect? Start with Option 2 (ngrok) for immediate testing, then move to Option 3 (production) for real use!** 🚀
