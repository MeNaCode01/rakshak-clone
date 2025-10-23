# 🚀 ngrok Setup Guide - Complete Instructions

## ⚠️ Windows Defender Alert

Windows Defender may flag ngrok as a potential threat (FALSE POSITIVE). ngrok is legitimate and safe - it's used by millions of developers worldwide.

---

## 📥 **Step 1: Download ngrok**

### Option A: Official Website (Recommended)

1. Go to: **https://ngrok.com/download**
2. Click **"Download For Windows"**
3. Save the ZIP file

### Option B: Direct Link

Download: https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip

---

## 🔓 **Step 2: Handle Windows Defender**

When you try to extract ngrok.zip, Windows Defender might block it.

### Fix This:

1. Open **Windows Security**
2. Go to **Virus & threat protection**
3. Click **Protection history**
4. Find ngrok.zip entry
5. Click **Actions** → **Allow**

**OR**

1. Open **Windows Security** → **Virus & threat protection**
2. Click **Manage settings**
3. Turn off **Real-time protection** temporarily
4. Extract ngrok.zip
5. Turn protection back on
6. Go to **Protection history** and Allow ngrok.exe

---

## 📂 **Step 3: Extract ngrok**

1. Right-click `ngrok.zip`
2. Select **Extract All...**
3. Extract to: `C:\Users\MANAV\Downloads\Rakshak2.0-origin-frontend\`
4. You should now have `ngrok.exe` in your project folder

---

## ✅ **Step 4: Verify Installation**

Open PowerShell in your project folder and run:

```powershell
.\ngrok.exe version
```

You should see: `ngrok version 3.x.x`

---

## 🎯 **Step 5: Start Your Video Call Service**

### Terminal 1: Start your dev server

```powershell
cd client
npm run dev
```

Wait for it to show: `Local: http://localhost:5173/`

### Terminal 2: Start ngrok

```powershell
.\ngrok.exe http 5173
```

---

## 📋 **Step 6: Copy and Share the URL**

ngrok will show output like this:

```
Session Status                online
Forwarding                    https://abc-123-xyz.ngrok-free.app -> http://localhost:5173
```

**Copy the HTTPS URL:** `https://abc-123-xyz.ngrok-free.app`

---

## 🌐 **Step 7: Share with Participants**

### Method A: Share the meeting page

Send them: `https://abc-123-xyz.ngrok-free.app/meet`

They will:

1. Open the link
2. Enter a room ID (e.g., "meeting-123")
3. Click Join

### Method B: Share direct room link

Create a room first, then share:
`https://abc-123-xyz.ngrok-free.app/room/meeting-123`

They just click and join instantly!

---

## 🎥 **Complete Example Flow**

### You (Host):

```powershell
# Terminal 1
cd client
npm run dev

# Terminal 2 (new terminal)
.\ngrok.exe http 5173
```

1. Copy ngrok URL: `https://abc-123.ngrok-free.app`
2. Open in your browser: `https://abc-123.ngrok-free.app/meet`
3. Enter room ID: "patient-john-oct23"
4. Click Join

### Participant:

1. Receives link: `https://abc-123.ngrok-free.app/meet`
2. Opens in browser
3. Enters same room ID: "patient-john-oct23"
4. Clicks Join
5. ✅ Video call connected!

---

## 🔧 **Troubleshooting**

### Problem: "ngrok not found"

**Solution:** Make sure ngrok.exe is in your project root folder

### Problem: Windows Defender blocks ngrok

**Solution:** Follow Step 2 above to allow ngrok

### Problem: "Failed to complete tunnel connection"

**Solution:**

- Check internet connection
- Make sure dev server is running on port 5173
- Try restarting ngrok

### Problem: ngrok URL not working

**Solution:**

- Verify dev server is running (`npm run dev`)
- Check ngrok terminal shows "Session Status: online"
- Try refreshing the ngrok URL

### Problem: Camera/Microphone not working

**Solution:**

- Must use HTTPS URL (ngrok provides this)
- Grant browser permissions
- Make sure you added ZegoCloud credentials

---

## 💡 **Pro Tips**

1. **Keep terminals open:** Don't close ngrok or dev server terminals
2. **New URL each time:** ngrok URL changes when you restart ngrok
3. **Free tier limits:** ngrok free has bandwidth limits
4. **Authenticate for better service:**
   ```powershell
   .\ngrok.exe config add-authtoken YOUR_TOKEN
   ```
   Get token from: https://dashboard.ngrok.com/get-started/your-authtoken

---

## 🎯 **Quick Commands Reference**

```powershell
# Check if ngrok is working
.\ngrok.exe version

# Start ngrok (after dev server is running)
.\ngrok.exe http 5173

# Stop ngrok (in ngrok terminal)
Ctrl+C

# Restart dev server
cd client
npm run dev
```

---

## 🔒 **Security Notes**

- ✅ ngrok creates secure HTTPS tunnel
- ✅ ZegoCloud provides end-to-end encryption
- ✅ Room IDs act as passwords
- ✅ Don't share room links publicly
- ✅ Use complex room IDs for sensitive calls

---

## 📞 **Need Help?**

If you get stuck:

1. Check ngrok terminal for error messages
2. Check dev server terminal for errors
3. Verify ZegoCloud credentials in `.env`
4. Try restarting both servers
5. Check `ZEGOCLOUD_TROUBLESHOOTING.md`

---

## ✨ **You're Ready!**

Once ngrok is running:

- Share the HTTPS URL with anyone
- They can join from anywhere in the world
- No special setup needed on their side
- Just need a browser with camera/microphone

**Happy video calling! 🎉**
