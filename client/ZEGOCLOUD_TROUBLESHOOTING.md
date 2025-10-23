# ZegoCloud Video Conference Troubleshooting Guide

## � Quick Setup (Start Here!)

### **Step 0: Get Valid ZegoCloud Credentials**

⚠️ **CRITICAL**: The hardcoded credentials in the code are test values and **may not work**. You MUST get your own credentials:

1. **Go to ZegoCloud Console**: https://console.zegocloud.com/
2. **Sign up/Log in** to your account
3. **Create a New Project**:
   - Click "Create Project"
   - Name: "Rakshak Video Call" (or any name)
   - **Type**: Select "Video Call" or "Video Conferencing"
   - Click "Create"
4. **Get Your Credentials**:
   - App ID: A numeric value (e.g., 123456789)
   - Server Secret: A long alphanumeric string (e.g., "abc123def456...")
5. **Add to Environment Variables**:
   ```bash
   # Create a .env file in the client folder
   VITE_ZEGO_APP_ID=your_actual_app_id
   VITE_ZEGO_SERVER_SECRET=your_actual_server_secret
   ```
6. **Restart your dev server** after adding credentials

### **Alternative: Use Hardcoded Credentials (Quick Test)**

If you want to test quickly without env variables:

- Open `client/src/config/zegoConfig.js`
- Replace `APP_ID` and `SERVER_SECRET` with your actual values from ZegoCloud console

## �🚨 Connection Timeout Issue - Step by Step Solutions

### **Step 1: Verify Your ZegoCloud Credentials**

1. **Go to ZegoCloud Console**: https://console.zegocloud.com/
2. **Check your project settings**:
   - App ID should be a number (like: 524565525)
   - Server Secret should be a long string (like: 1238b43d7a2a0a2a6d7dd4db8f6c4fb6)
3. **Make sure your project is "Video Call" type**
4. **Verify the project is active and not suspended**

### **Step 2: Test Your Credentials**

Use the **"🧪 Test Credentials"** button in the error screen to verify:

- ✅ Token generation works
- ✅ ZegoCloud instance creation works
- ✅ Network connectivity to ZegoCloud servers

### **Step 3: Run Comprehensive Diagnostics**

Use the **"🔍 Run Diagnostics"** button to check:

- ✅ App ID format is valid
- ✅ Server Secret format is valid
- ✅ Browser supports WebRTC
- ✅ HTTPS or localhost detected
- ✅ Internet connection is working

### **Step 4: Common Issues & Solutions**

#### **Issue 1: Invalid Credentials**

**Symptoms**: Hangs at "Generating authentication token..."
**Solution**:

- Double-check App ID and Server Secret in ZegoCloud console
- Make sure you copied the credentials exactly (no extra spaces)
- Verify the project is active

#### **Issue 2: Network/Firewall Issues**

**Symptoms**: Hangs at "Creating ZegoCloud instance..." or "attempting to join room..."
**Solutions**:

- Check if your firewall is blocking ZegoCloud servers
- Try from a different network (mobile hotspot)
- Check if your company/school network blocks video calling

#### **Issue 3: Browser Permissions**

**Symptoms**: Hangs after "attempting to join room..."
**Solutions**:

- Allow camera and microphone permissions when prompted
- Check browser settings for camera/microphone access
- Try in incognito/private mode

#### **Issue 4: HTTPS Requirements**

**Symptoms**: Various errors in non-HTTPS environments
**Solutions**:

- Use localhost (which works with HTTP)
- Deploy to HTTPS domain
- Use ngrok or similar for HTTPS tunneling

### **Step 5: Alternative Solutions**

#### **Option 1: Try Different Browser**

- Chrome (recommended)
- Firefox
- Edge
- Safari (if on Mac)

#### **Option 2: Clear Browser Data**

- Clear cache and cookies
- Disable browser extensions temporarily
- Try incognito/private mode

#### **Option 3: Check ZegoCloud Service Status**

- Visit ZegoCloud status page
- Check if there are any ongoing issues

### **Step 6: Manual Testing**

If all else fails, try this manual test:

1. **Open browser console** (F12)
2. **Paste this code** to test token generation:

```javascript
// Test token generation manually
const appID = 524565525; // Your App ID
const serverSecret = "1238b43d7a2a0a2a6d7dd4db8f6c4fb6"; // Your Server Secret
const roomID = "test-room";
const userID = Date.now().toString();
const userName = "TestUser";

// This should work without errors
const token = ZegoUIKitPrebuilt.generateKitTokenForTest(
  appID,
  serverSecret,
  roomID,
  userID,
  userName
);
console.log("Token generated:", token);
```

### **Step 7: Contact Support**

If nothing works:

1. **Check ZegoCloud documentation**: https://docs.zegocloud.com/
2. **Contact ZegoCloud support** with your App ID
3. **Provide error logs** from browser console

## 🔧 Quick Fixes to Try Right Now

1. **Refresh the page** and try again
2. **Click "🧪 Test Credentials"** button
3. **Click "🔍 Run Diagnostics"** button
4. **Try in a different browser**
5. **Check browser console** (F12) for error messages

## 📞 Need Help?

If you're still having issues:

1. Take a screenshot of the error screen
2. Copy any error messages from browser console
3. Note which step the diagnostics fail at
4. Contact support with this information
