# 🚀 GitHub Setup Instructions

## Quick Setup (3 Steps)

### 1. Extract the ZIP file
- Extract all files to a folder
- You should see: server.js, package.json, public/, etc.

### 2. Rename gitignore.txt
```bash
# Mac/Linux
mv gitignore.txt .gitignore

# Windows (Command Prompt)
rename gitignore.txt .gitignore
```

### 3. Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ExpertFinder standalone"

# Add your GitHub repository
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## That's it! Now you can:

✅ **Deploy to Railway:**
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add volume for database: `/app/experts.db`
5. Done! Your app is live

✅ **Deploy to Render:**
1. Go to [render.com](https://render.com)
2. New Web Service → Connect GitHub
3. Build: `npm install`
4. Start: `npm start`
5. Deploy!

✅ **Deploy to Fly.io:**
```bash
fly launch
fly deploy
```

## Important Notes:

- **gitignore.txt** → Rename to **.gitignore** (starts with a dot)
- This prevents committing node_modules and database files
- Your database (experts.db) will be created automatically on first run

## Default Login:
- Username: `adminfarda`
- Password: `tehranprague`

## Questions?
Check the included documentation:
- QUICK_START.md - Fast setup guide
- README.md - Complete documentation
- DEPLOYMENT_COMPARISON.md - Hosting options

Happy coding! 🎉
