# 📁 Project File Structure

## Core Application Files

### `server.js` ⭐ MAIN BACKEND FILE
**What it does:** 
- Runs the Node.js/Express API server
- Handles all database operations with SQLite
- Provides REST API endpoints for the frontend
- Serves the frontend HTML file

**Key features:**
- User authentication (login)
- CRUD operations for experts
- CRUD operations for expertise fields
- CRUD operations for users
- Database initialization
- Excel import/export support

**Environment variables:**
- `PORT` - Server port (default: 3000)
- `ADMIN_PASSWORD` - Admin password (default: tehranprague)
- `DATABASE_PATH` - Database file path (default: ./experts.db)

---

### `public/index.html` ⭐ MAIN FRONTEND FILE
**What it does:**
- Complete React-based user interface
- Handles all user interactions
- Communicates with backend API
- Provides expert search, add, edit, delete functionality

**Key features:**
- User login interface
- Expert search with filters
- Expert management (add/edit/delete)
- Field management
- User management (admin)
- Excel import/export
- WhatsApp integration
- Timezone display
- Social media links

**Configuration:**
- Line 64-68: API endpoint configuration
- Line 65: Admin password constant

---

### `package.json`
**What it does:**
- Lists all Node.js dependencies
- Defines npm scripts
- Project metadata

**Dependencies:**
- `express` - Web server framework
- `cors` - Cross-origin resource sharing
- `sqlite3` - SQLite database driver

**Scripts:**
- `npm start` - Start the server
- `npm run dev` - Start with auto-reload (requires nodemon)

---

### `experts.db` (Auto-generated)
**What it does:**
- SQLite database file (created automatically on first run)
- Stores all your data

**Tables:**
- `users` - User accounts
- `experts` - Expert information
- `expertise_fields` - Available expertise categories

**Backup:** Copy this file to backup your data!

---

## Configuration Files

### `.env.example`
**What it does:**
- Template for environment variables
- Copy to `.env` and customize

**Variables:**
```env
PORT=3000                    # Server port
NODE_ENV=production          # Environment
ADMIN_PASSWORD=tehranprague  # Admin password
DATABASE_PATH=./experts.db   # Database location
```

---

### `.gitignore`
**What it does:**
- Tells Git which files to ignore
- Prevents committing sensitive data

**Ignores:**
- `node_modules/` - Dependencies (installed via npm)
- `*.db` - Database files
- `.env` - Environment variables (secrets)
- Logs and temporary files

---

## Docker Files

### `Dockerfile`
**What it does:**
- Instructions to build a Docker container
- Packages your app in a container

**Usage:**
```bash
docker build -t expertfinder .
docker run -p 3000:3000 -v $(pwd)/data:/app/data expertfinder
```

---

### `docker-compose.yml`
**What it does:**
- Defines Docker services
- Easier than manual docker commands

**Usage:**
```bash
docker-compose up -d    # Start
docker-compose down     # Stop
docker-compose logs     # View logs
```

---

## Quick Start Scripts

### `start.sh` (Mac/Linux)
**What it does:**
- Checks Node.js installation
- Installs dependencies
- Starts the server

**Usage:**
```bash
chmod +x start.sh
./start.sh
```

---

### `start.bat` (Windows)
**What it does:**
- Same as start.sh but for Windows
- Checks Node.js installation
- Installs dependencies
- Starts the server

**Usage:**
Double-click the file or:
```cmd
start.bat
```

---

## Documentation Files

### `README.md` ⭐ READ THIS FIRST
**What it contains:**
- Project overview
- Installation instructions
- Deployment options
- API documentation
- Troubleshooting

---

### `QUICK_START.md`
**What it contains:**
- Super quick setup guide (3 steps)
- Common issues and solutions
- Quick reference for features

---

### `DEPLOYMENT_COMPARISON.md`
**What it contains:**
- Detailed comparison of hosting platforms
- Pros and cons of each option
- Cost analysis
- Setup difficulty ratings
- Recommendations by use case

---

### `GITHUB_PAGES_DEPLOYMENT.md`
**What it contains:**
- How to deploy frontend to GitHub Pages
- How to deploy backend separately
- CORS configuration
- Step-by-step guide

---

## File Priority Guide

### To Run Locally:
1. ✅ `server.js` - Backend
2. ✅ `public/index.html` - Frontend
3. ✅ `package.json` - Dependencies
4. ⚙️ `.env` (optional) - Configuration

### To Deploy:
1. ✅ `server.js`
2. ✅ `public/index.html`
3. ✅ `package.json`
4. ✅ `.gitignore`
5. ⚙️ `.env` (create from .env.example)

### To Deploy with Docker:
1. ✅ `Dockerfile`
2. ✅ `docker-compose.yml`
3. ✅ Everything else

---

## Workflow

### Development:
```
1. Edit files in your code editor
2. Save changes
3. Restart server: Ctrl+C then `npm start`
4. Test at http://localhost:3000
```

### Production:
```
1. Push to GitHub
2. Deploy to Railway/Render/Fly.io
3. Platform auto-detects and deploys
4. Access at your deployed URL
```

---

## Which Files to Edit?

### Change Admin Password:
- **Option 1:** Create `.env` file with `ADMIN_PASSWORD=new_password`
- **Option 2:** Edit `server.js` line 7 to change default

### Change Port:
- **Option 1:** Create `.env` file with `PORT=8080`
- **Option 2:** Edit `server.js` line 6 to change default

### Add New API Endpoint:
- Edit `server.js` and add new route

### Change Frontend:
- Edit `public/index.html`
- Modify React components (starting around line 89)

### Add Default Expertise Fields:
- Edit `server.js` line 62-69

---

## File Sizes (Approximate)

```
server.js           ~15 KB    (Backend logic)
public/index.html   ~66 KB    (Frontend UI)
package.json        ~1 KB     (Dependencies list)
README.md           ~8 KB     (Documentation)
experts.db          Variable  (Your data)
node_modules/       ~50 MB    (After npm install)
```

---

## Important Notes

1. **Never commit `.env` to Git** - It contains passwords!
2. **Backup `experts.db`** - It's your entire database!
3. **Keep `node_modules/` out of Git** - It's huge and auto-installed
4. **Read `README.md`** - It has all the details
5. **Use `.env.example`** - Copy it to `.env` and customize

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Backup database
cp experts.db experts.backup.db

# View database
sqlite3 experts.db
```

---

## Need More Info?

- **General setup:** Read `README.md`
- **Quick start:** Read `QUICK_START.md`
- **Deployment options:** Read `DEPLOYMENT_COMPARISON.md`
- **GitHub Pages:** Read `GITHUB_PAGES_DEPLOYMENT.md`
- **API details:** See "API Endpoints" section in `README.md`
