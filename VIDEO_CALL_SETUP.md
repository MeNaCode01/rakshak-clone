# 🎥 Video Call Feature Setup Guide

## Issues Fixed

1. ✅ **Async/Await Bug**: Removed incorrect `await` on `joinRoom()` which was causing infinite hangs
2. ✅ **Network Test Bug**: Fixed fetch timeout using proper AbortController
3. ✅ **Environment Variables**: Added support for credentials via `.env` file
4. ✅ **Better Error Messages**: Enhanced debugging and error feedback

## Quick Start

### 1. Get ZegoCloud Credentials

**You MUST get your own credentials** - the default test credentials may not work:

1. Go to https://console.zegocloud.com/
2. Sign up or log in
3. Create a new project:
   - **Project Type**: Video Call / Video Conferencing
   - **Name**: Rakshak Video Call (or any name)
4. Copy your credentials:
   - **App ID**: A number (e.g., 123456789)
   - **Server Secret**: A long string (e.g., "abc123...")

### 2. Configure Your Application

**Option A: Using Environment Variables (Recommended)**

```bash
# In the client folder, create/edit .env file
cd client
copy .env.example .env

# Edit .env and add your credentials:
VITE_ZEGO_APP_ID=123456789
VITE_ZEGO_SERVER_SECRET=your_actual_server_secret_here
```

**Option B: Hardcode for Quick Testing**

Edit `client/src/config/zegoConfig.js`:

```javascript
export const ZEGO_CONFIG = {
  APP_ID: 123456789, // Your actual App ID
  SERVER_SECRET: "your_actual_server_secret", // Your actual Server Secret
  // ... rest of config
};
```

### 3. Install Dependencies & Run

```bash
cd client
npm install
npm run dev
```

### 4. Test the Video Call

1. Navigate to `http://localhost:5173/meet`
2. Enter a room ID (e.g., "test-room-123")
3. Click "Join Room"
4. Allow camera/microphone permissions
5. You should see the video call interface

### 5. Share the Meeting

- Copy the generated room link from the meeting interface
- Share with other participants
- They'll join the same room

## Common Issues & Solutions

### Issue: "Connection Timeout" or Infinite Loading

**Causes:**

- Invalid or expired credentials
- Network/firewall blocking ZegoCloud servers
- Browser permissions not granted

**Solutions:**

1. Verify credentials in ZegoCloud console
2. Click "🧪 Test Credentials" button in error screen
3. Click "🔍 Run Diagnostics" to check all systems
4. Try different network (e.g., mobile hotspot)
5. Check browser console for detailed errors

### Issue: Camera/Microphone Not Working

**Solutions:**

1. Grant permissions when browser prompts
2. Check browser settings (chrome://settings/content)
3. Must use HTTPS or localhost
4. Try different browser (Chrome recommended)

### Issue: "Invalid ZegoCloud App ID" Error

**Solution:**

- Double-check credentials from ZegoCloud console
- Ensure no extra spaces when copying
- Verify project is active in ZegoCloud console

### Issue: Network Connectivity Problems

**Solutions:**

1. Check if firewall is blocking ZegoCloud
2. Try from different network
3. Ensure internet connection is stable
4. Corporate/school networks may block video calls

## Browser Requirements

- ✅ Chrome 74+ (Recommended)
- ✅ Firefox 66+
- ✅ Safari 12+
- ✅ Edge 79+

## HTTPS Requirements

- ✅ localhost (works with HTTP)
- ✅ HTTPS domains
- ❌ HTTP on non-localhost (camera/mic won't work)

## Advanced Configuration

Edit `client/src/config/zegoConfig.js` for:

- **DEFAULT_SCENARIO**: 'GroupCall', 'OneOnOneCall', or 'LiveStreaming'
- **SHOW_PRE_JOIN_VIEW**: true/false (show preview before joining)
- **AUTO_START_CAMERA**: true/false (auto-enable camera)
- **AUTO_START_MICROPHONE**: true/false (auto-enable mic)

## Testing Multiple Participants

**Option 1: Multiple Browser Windows**

1. Open meeting in Chrome
2. Open same room link in Firefox
3. Test video/audio between browsers

**Option 2: Incognito/Private Mode**

1. Open regular window - join room
2. Open incognito window - join same room
3. Test communication

**Option 3: Multiple Devices**

1. Join from computer
2. Join from mobile phone with same room ID
3. Test cross-device communication

## Debugging Tips

1. **Open Browser Console** (F12) to see detailed logs
2. **Check Network Tab** to see ZegoCloud API calls
3. **Use Test Buttons** in error screen:
   - 🧪 Test Credentials
   - 🔍 Run Diagnostics
   - 🔄 Retry Connection
4. **Check ZegoCloud Console** for usage stats and errors

## Need Help?

1. **Check Troubleshooting Guide**: `ZEGOCLOUD_TROUBLESHOOTING.md`
2. **ZegoCloud Docs**: https://docs.zegocloud.com/
3. **ZegoCloud Support**: Contact via console
4. **Browser Console**: Check for error messages (F12)

## Production Deployment

Before deploying to production:

1. ✅ Use environment variables (never hardcode credentials)
2. ✅ Deploy to HTTPS domain
3. ✅ Test on target browsers
4. ✅ Monitor ZegoCloud usage in console
5. ✅ Set up error tracking/monitoring
6. ✅ Consider ZegoCloud pricing limits

## Security Notes

- 🔒 Never commit `.env` file to git
- 🔒 Keep Server Secret private
- 🔒 Use environment variables in production
- 🔒 Rotate credentials periodically
- 🔒 Monitor usage in ZegoCloud console
