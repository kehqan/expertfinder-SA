# 🚀 Quick Start Guide - ExpertFinder Standalone

Get your expert finder running in under 5 minutes!

## ⚡ Super Quick Start (3 Steps)

### Windows Users:
1. Double-click `start.bat`
2. Wait for installation
3. Open http://localhost:3000

### Mac/Linux Users:
```bash
./start.sh
```
or
```bash
npm install
npm start
```

Then open: http://localhost:3000

**Default Login:**
- Username: `adminfarda`
- Password: `tehranprague`

---

## 📦 What You Got

```
expertfinder-standalone/
├── 📄 server.js              ← Backend API (Node.js + Express)
├── 📄 package.json           ← Dependencies
├── 📁 public/
│   └── index.html            ← Frontend (React app)
├── 📄 README.md              ← Full documentation
├── 📄 DEPLOYMENT_COMPARISON.md ← Compare hosting options
├── 📄 GITHUB_PAGES_DEPLOYMENT.md ← Deploy to GitHub Pages
├── 🐳 Dockerfile            ← For Docker deployment
├── 🐳 docker-compose.yml    ← Docker Compose config
├── 🚀 start.sh              ← Quick start (Mac/Linux)
└── 🚀 start.bat             ← Quick start (Windows)
```

---

## 🎯 What Changed from Netlify?

### Before (Netlify-dependent):
- ❌ Required Netlify account
- ❌ Required Netlify Functions
- ❌ Required Neon PostgreSQL
- ❌ Hit credit limits
- ❌ Can't run locally easily

### After (Standalone):
- ✅ No Netlify needed
- ✅ Pure Node.js/Express
- ✅ SQLite database (built-in)
- ✅ No credit limits
- ✅ Run anywhere

---

## 🌐 Deployment Options (Ranked)

### 1️⃣ Railway (BEST - Free 500h/month)
**Why:** Easy, reliable, free tier, persistent database
```
1. Go to railway.app
2. Sign up with GitHub
3. New Project → Deploy from GitHub
4. Select your repo
5. Add volume for database persistence
6. Done!
```
Your app: `https://yourapp.up.railway.app`

### 2️⃣ Render (FREE but spins down)
**Why:** Completely free, automatic SSL
```
1. Go to render.com
2. New Web Service
3. Connect GitHub
4. Build: npm install
5. Start: npm start
6. Deploy!
```

### 3️⃣ Fly.io (FREE tier + paid)
**Why:** Professional, global CDN
```bash
fly launch
fly deploy
```

### 4️⃣ Your Own Server (VPS)
**Why:** Full control, multiple apps
```bash
ssh user@your-server
git clone your-repo
cd expertfinder-standalone
npm install
npm install -g pm2
pm2 start server.js
```

### 5️⃣ Docker (Any platform)
```bash
docker-compose up -d
```

---

## 📱 Mobile/Remote Access

### Option A: ngrok (Quick Testing)
```bash
# Install ngrok from ngrok.com
ngrok http 3000
```
You get: `https://random-string.ngrok.io`

### Option B: Deploy to Cloud (Permanent)
Use Railway, Render, or Fly.io (see above)

---

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change default admin password
- [ ] Use environment variables for passwords
- [ ] Enable HTTPS (automatic on Railway/Render/Fly.io)
- [ ] Set up regular database backups
- [ ] Restrict CORS to your domain only

---

## 💾 Database

### SQLite Database
- File: `experts.db` (created automatically)
- Lightweight, no setup needed
- Perfect for small to medium apps

### Backup Your Database
```bash
# Manual backup
cp experts.db experts.backup.db

# Automated daily backup (Linux/Mac)
echo "0 2 * * * cp /path/to/experts.db /path/to/backup/experts.$(date +\%Y\%m\%d).db" | crontab -
```

### View Database
```bash
# Install sqlite3
sqlite3 experts.db

# Inside sqlite3:
.tables              # Show tables
SELECT * FROM users; # Query users
.quit                # Exit
```

---

## 🐛 Common Issues

### "Port 3000 already in use"
```bash
# Find what's using port 3000
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows

# Or use different port
PORT=8080 npm start
```

### "npm: command not found"
Install Node.js from https://nodejs.org/

### "Database is locked"
```bash
# Kill all Node processes
pkill -9 node  # Mac/Linux
taskkill /F /IM node.exe  # Windows

# Restart server
npm start
```

### CORS errors when deployed
Add your domain to CORS in `server.js`:
```javascript
app.use(cors({
  origin: ['https://yourdomain.com', 'http://localhost:3000']
}));
```

---

## 📊 Features

✅ User authentication
✅ Expert database management
✅ Field/expertise categories
✅ WhatsApp integration
✅ Excel import/export
✅ Timezone support
✅ Social media links
✅ Admin panel
✅ User management
✅ Search and filtering

---

## 🎓 Learning Resources

Want to understand how it works?

1. **Backend**: Check `server.js`
   - Express.js server
   - SQLite database operations
   - REST API endpoints

2. **Frontend**: Check `public/index.html`
   - React components
   - API calls
   - UI/UX

3. **Database**: Check `experts.db`
   - Three tables: users, experts, expertise_fields
   - SQLite SQL syntax

---

## 💡 Tips

1. **Development**: Use `npm run dev` for auto-restart
2. **Production**: Use PM2 for process management
3. **Monitoring**: Check logs with `pm2 logs`
4. **Updates**: Pull from git and restart
5. **Scaling**: Move to PostgreSQL when needed

---

## ❓ Need Help?

1. Check `README.md` for detailed docs
2. Check `DEPLOYMENT_COMPARISON.md` for hosting options
3. Check `GITHUB_PAGES_DEPLOYMENT.md` for GitHub Pages setup
4. Review the troubleshooting section above

---

## 🎉 You're All Set!

Your ExpertFinder is now:
- ✅ Independent from Netlify
- ✅ Free to run forever
- ✅ Deployable anywhere
- ✅ Easy to maintain

**Next Steps:**
1. Test locally: `npm start`
2. Customize if needed
3. Deploy to Railway/Render
4. Start using!

Happy expert finding! 🚀
