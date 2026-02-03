# ExpertFinder - Standalone Version

A self-hosted expert finder application with Node.js backend and SQLite database - completely independent from Netlify!

## 🚀 Features

- **Standalone**: No dependency on Netlify or any cloud service
- **SQLite Database**: Lightweight, file-based database - no external DB needed
- **Easy Deployment**: Run locally or deploy to any hosting service
- **Zero Configuration**: Works out of the box

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## 🔧 Local Setup

1. **Extract the files** to a folder

2. **Install dependencies**:
```bash
npm install
```

3. **Start the server**:
```bash
npm start
```

4. **Open your browser** and go to:
```
http://localhost:3000
```

That's it! The application will create a SQLite database (`experts.db`) automatically on first run.

## 👤 Default Login

- **Username**: `adminfarda`
- **Password**: `tehranprague`

## 📁 Project Structure

```
expertfinder-standalone/
├── server.js           # Backend API server
├── package.json        # Dependencies
├── experts.db          # SQLite database (created automatically)
├── public/
│   └── index.html      # Frontend application
└── README.md           # This file
```

## 🌐 Deployment Options

### Option 1: Railway (FREE - Recommended)

Railway offers 500 hours/month free tier with persistent storage.

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub and select the repository
4. Railway will auto-detect Node.js and deploy
5. Your app will be live at: `https://your-app.up.railway.app`

**Important**: Add a volume in Railway dashboard to persist the database:
- Go to your project → Service → Variables
- Add Volume: Mount path `/app/experts.db`

### Option 2: Render (FREE)

Render offers free web services (spins down after inactivity).

1. Create account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Deploy!

**Note**: Free tier databases spin down after inactivity. Use persistent disks for database storage.

### Option 3: Fly.io (FREE tier available)

1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Login: `fly auth login`
3. Launch app: `fly launch`
4. Deploy: `fly deploy`

### Option 4: Your Own VPS (DigitalOcean, AWS, etc.)

1. SSH into your server
2. Clone/upload your project
3. Install Node.js if not present
4. Run:
```bash
npm install
npm start
```

5. Use PM2 to keep it running:
```bash
npm install -g pm2
pm2 start server.js --name expertfinder
pm2 save
pm2 startup
```

6. Setup nginx reverse proxy (optional):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 5: Heroku

1. Create `Procfile`:
```
web: node server.js
```

2. Deploy:
```bash
heroku create your-app-name
git push heroku main
```

## 🔒 Security Notes

1. **Change the default password** after first login
2. **Use environment variables** for passwords in production:
```javascript
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "tehranprague";
```

3. **Add HTTPS** in production (most hosting providers offer this free)

## 💾 Database Backup

Your SQLite database is stored in `experts.db`. To backup:

```bash
# Create backup
cp experts.db experts.backup.db

# Or with timestamp
cp experts.db experts.backup.$(date +%Y%m%d_%H%M%S).db
```

## 🔄 Migration from Netlify

If you have existing data in Netlify:

1. Export your data from Netlify database
2. Use the import feature in the admin panel
3. Or manually insert data into SQLite

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Change port in server.js or use environment variable
PORT=8080 npm start
```

**Database locked?**
- Close all connections to the database
- Restart the server

**CORS errors?**
- Check that your frontend is using the correct API URL
- Verify CORS is enabled in server.js

## 📝 Development

To run in development mode with auto-restart:

```bash
npm run dev
```

This uses nodemon to automatically restart the server when files change.

## 🌍 Environment Variables

You can use these environment variables:

```bash
PORT=3000                    # Server port (default: 3000)
NODE_ENV=production          # Environment
ADMIN_PASSWORD=your_password # Admin password
```

## 📊 API Endpoints

All endpoints are under `/api`:

- `GET /api/init-db` - Initialize database
- `POST /api/login` - User login
- `GET /api/get-experts` - Get all experts
- `POST /api/add-expert` - Add new expert
- `POST /api/update-expert` - Update expert
- `POST /api/delete-expert` - Delete expert
- `POST /api/import-experts` - Import multiple experts
- `GET /api/get-fields` - Get expertise fields
- `POST /api/add-field` - Add field
- `POST /api/delete-field` - Delete field
- `GET /api/get-users` - Get users
- `POST /api/add-user` - Add user
- `POST /api/update-user` - Update user
- `POST /api/delete-user` - Delete user

## 📧 Support

For issues or questions, please check:
- The troubleshooting section above
- GitHub issues (if repository is public)

## 📄 License

MIT License - Feel free to use and modify as needed!
