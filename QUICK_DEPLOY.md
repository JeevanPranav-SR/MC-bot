# ⚡ Quick Deploy Guide - 5 Minutes to Live!

Choose the easiest option for you:

---

## 🥇 Option 1: Render (Easiest - Recommended)

**Time: 5 minutes | Cost: FREE**

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # Create repo on GitHub, then:
   git remote add origin https://github.com/YOUR_USERNAME/hc-bot.git
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com) → Sign up (use GitHub)
   - Click "New +" → "Web Service"
   - Connect your GitHub repo
   - Settings:
     - **Name**: `ad-hc-bot`
     - **Build Command**: `npm install`
     - **Start Command**: `npm run web`
   - Add Environment Variable:
     - Key: `GROQ_API_KEY`
     - Value: `your_api_key_here`
   - Click "Create Web Service"
   - Wait 2-3 minutes → **DONE!** ✅

**Your bot is live at:** `https://ad-hc-bot.onrender.com`

---

## 🥈 Option 2: Vercel (Fastest)

**Time: 3 minutes | Cost: FREE**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   # Follow prompts
   # Add GROQ_API_KEY when asked
   ```

**Your bot is live instantly!** ✅

---

## 🥉 Option 3: Railway (Simple)

**Time: 4 minutes | Cost: FREE ($5 credit)**

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. "New Project" → "Deploy from GitHub"
4. Select your repo
5. Add `GROQ_API_KEY` environment variable
6. **DONE!** ✅

---

## 📝 Before Deploying Checklist

- [ ] Your code is pushed to GitHub
- [ ] `.env` file is NOT committed (it's in `.gitignore`)
- [ ] You have your `GROQ_API_KEY` ready
- [ ] Test locally: `npm run web` works

---

## 🔧 After Deploying

1. **Update URLs:**
   - Edit `public/sitemap.xml` → Replace `your-domain.com`
   - Edit `public/index.html` → Update Open Graph URLs (line ~10)
   - Edit `public/robots.txt` → Update sitemap URL

2. **Test:**
   - Visit your deployed URL
   - Ask a test question
   - Verify it works

3. **Share:**
   - Post on social media
   - Share with friends
   - Submit to Product Hunt

---

## 🆘 Troubleshooting

**Bot not responding?**
- Check `GROQ_API_KEY` is set correctly
- Check server logs in your platform dashboard
- Verify API key is valid

**Build fails?**
- Make sure `package.json` has correct scripts
- Check Node.js version (needs 14+)
- Verify all dependencies are listed

**404 errors?**
- Check start command is `npm run web`
- Verify `server.js` exists
- Check port configuration

---

## 📚 Next Steps

After deploying, check out:
- `DEPLOYMENT.md` - Full deployment guide
- `MARKETING_TEMPLATES.md` - Ready-to-use marketing content
- `README.md` - Project documentation

---

**Need help?** Check your platform's documentation or reach out!

**Good luck! 🚀**




