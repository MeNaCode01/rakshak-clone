# 🚀 Vercel Deployment Guide - Quick & Easy

## ✨ Why Vercel?

- ✅ **Free forever** (for personal projects)
- ✅ **Permanent URL** (no need to restart like ngrok)
- ✅ **Automatic HTTPS** (works with camera/microphone)
- ✅ **Fast CDN** (loads quickly worldwide)
- ✅ **Easy updates** (just push and it deploys)

---

## 📋 **Step 1: Prepare Your Environment Variables**

Before deploying, you need ZegoCloud credentials:

1. **Get ZegoCloud credentials:**

   - Go to: https://console.zegocloud.com/
   - Sign up/Login
   - Create a project (Video Call type)
   - Copy your **App ID** and **Server Secret**

2. **You'll add these to Vercel later** (we'll do it during deployment)

---

## 🎯 **Step 2: Deploy to Vercel (3 Options)**

### **Option A: Using Vercel CLI (Fastest - 2 minutes)**

```powershell
# Make sure you're in the client folder
cd client

# Login to Vercel (opens browser)
vercel login

# Deploy (follow the prompts)
vercel

# When prompted:
# - Set up and deploy? → YES
# - Which scope? → Your username
# - Link to existing project? → NO
# - Project name? → rakshak-health (or any name)
# - In which directory is your code? → ./
# - Want to override settings? → NO

# Wait for deployment...
# You'll get a URL like: https://rakshak-health-xyz.vercel.app
```

### **Option B: Using Vercel Dashboard (Easier for beginners)**

1. **Go to:** https://vercel.com/
2. **Sign up/Login** with GitHub, GitLab, or Bitbucket
3. **Click "Add New Project"**
4. **Import your Git repository** OR **Deploy from local**
5. **Configure:**
   - Framework Preset: **Vite**
   - Root Directory: **client**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Click "Deploy"**

### **Option C: Connect GitHub (Best for continuous deployment)**

1. **Push your code to GitHub:**

   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Go to:** https://vercel.com/
3. **Click "Add New Project"**
4. **Import from GitHub**
5. **Select your repository**
6. **Configure and deploy**

---

## 🔐 **Step 3: Add Environment Variables**

After deployment, add your ZegoCloud credentials:

### **Via Vercel Dashboard:**

1. Go to your project on https://vercel.com/
2. Click **Settings**
3. Click **Environment Variables**
4. Add these variables:

```
VITE_TEMPLATE_CLIENT_ID = 8bbcb06d826e4c9c7c41d14a6e3f75ab
VITE_ZEGO_APP_ID = YOUR_ACTUAL_APP_ID
VITE_ZEGO_SERVER_SECRET = YOUR_ACTUAL_SERVER_SECRET
```

5. **Click "Save"**
6. Go to **Deployments** tab
7. Click **"Redeploy"** to apply the new environment variables

### **Via CLI:**

```powershell
cd client

# Add environment variables
vercel env add VITE_ZEGO_APP_ID
# Paste your App ID when prompted

vercel env add VITE_ZEGO_SERVER_SECRET
# Paste your Server Secret when prompted

# Redeploy
vercel --prod
```

---

## ✅ **Step 4: Test Your Deployment**

1. **Open your Vercel URL:** `https://your-app.vercel.app`
2. **Navigate to:** `https://your-app.vercel.app/meet`
3. **Enter a room ID** and test
4. **Share the link** with someone to test video calling

---

## 🌐 **Step 5: Share with Others**

Now you can share your permanent URL with anyone:

### **Meeting Page:**

```
https://your-app.vercel.app/meet
```

### **Direct Room Link:**

```
https://your-app.vercel.app/room/meeting-123
```

**They can:**

- ✅ Open the link from anywhere
- ✅ Join instantly (no setup needed)
- ✅ Work on any device (laptop, phone, tablet)

---

## 🔄 **Step 6: Update Your Deployment**

When you make changes to your code:

### **If using CLI:**

```powershell
cd client
vercel --prod
```

### **If using GitHub:**

Just push your changes:

```powershell
git add .
git commit -m "Updated features"
git push
```

Vercel will automatically deploy! 🎉

---

## 🎯 **Complete Example Flow**

### **Initial Deployment:**

```powershell
# 1. Navigate to client folder
cd client

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. For production deployment
vercel --prod

# You'll get: https://rakshak-health.vercel.app
```

### **Add Environment Variables:**

1. Go to: https://vercel.com/dashboard
2. Select your project
3. Settings → Environment Variables
4. Add ZegoCloud credentials
5. Redeploy

### **Share with Users:**

Send them: `https://rakshak-health.vercel.app/meet`

---

## 🔧 **Troubleshooting**

### **Issue: Build fails**

**Solution:**

```powershell
# Test build locally first
cd client
npm run build

# If it works, then deploy
vercel --prod
```

### **Issue: Environment variables not working**

**Solution:**

- Make sure they start with `VITE_` prefix
- Redeploy after adding variables
- Check they're added to "Production" environment

### **Issue: Blank page after deployment**

**Solution:**

- Check browser console for errors
- Verify `vercel.json` is correct
- Make sure build output is in `dist` folder

### **Issue: Camera/microphone not working**

**Solution:**

- Vercel automatically provides HTTPS ✅
- Make sure ZegoCloud credentials are correct
- Grant browser permissions

---

## 💡 **Pro Tips**

1. **Custom Domain:**

   - Go to Settings → Domains
   - Add your own domain (e.g., health.yourdomain.com)

2. **Analytics:**

   - Vercel provides built-in analytics
   - See visitor stats and performance

3. **Preview Deployments:**

   - Each git branch gets its own preview URL
   - Test features before going to production

4. **Logs:**
   - Check deployment logs for errors
   - View runtime logs for debugging

---

## 📊 **Vercel vs ngrok Comparison**

| Feature           | ngrok       | Vercel     |
| ----------------- | ----------- | ---------- |
| **Setup**         | Every time  | Once       |
| **URL**           | Changes     | Permanent  |
| **Speed**         | Tunneled    | Fast CDN   |
| **Free tier**     | Limited     | Generous   |
| **HTTPS**         | ✅          | ✅         |
| **Custom domain** | ❌          | ✅         |
| **Auto updates**  | ❌          | ✅         |
| **Best for**      | Quick tests | Production |

---

## 🎓 **Next Steps After Deployment**

1. **Test thoroughly:**

   - Try video calls from different devices
   - Test on mobile phones
   - Check all features work

2. **Monitor usage:**

   - Check Vercel analytics
   - Monitor ZegoCloud usage

3. **Optimize:**

   - Enable caching
   - Optimize images
   - Reduce bundle size

4. **Share:**
   - Send links to users
   - Add to your portfolio
   - Share with colleagues

---

## 🆘 **Need Help?**

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **ZegoCloud Docs:** https://docs.zegocloud.com/

---

## ✨ **You're Almost Done!**

Run these commands now:

```powershell
cd client
vercel login
vercel --prod
```

Then add your ZegoCloud credentials in the Vercel dashboard, and you're live! 🚀
