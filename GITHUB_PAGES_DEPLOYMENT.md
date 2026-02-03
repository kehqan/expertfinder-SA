# Deploying to GitHub Pages with External API

Since GitHub Pages only hosts static files, you'll need to deploy the backend separately and configure the frontend to use it.

## Step 1: Deploy Backend API

Choose any of these options to deploy your backend:

### Option A: Railway (Recommended - Free)
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Node.js and deploys
6. Copy your app URL (e.g., `https://yourapp.up.railway.app`)

### Option B: Render (Free)
1. Go to [render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Deploy and copy the URL

### Option C: Fly.io (Free tier)
```bash
fly launch
fly deploy
```

## Step 2: Update Frontend for GitHub Pages

1. **Edit `public/index.html`** and change the API constant:

```javascript
// Replace this line:
const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
    ? 'http://localhost:3000/api' 
    : '/api';

// With your deployed backend URL:
const API = 'https://yourapp.up.railway.app/api';
```

2. **Update CORS in server.js** to allow your GitHub Pages domain:

```javascript
const cors = require('cors');

// Add this configuration
app.use(cors({
  origin: ['https://yourusername.github.io', 'http://localhost:3000'],
  credentials: true
}));
```

## Step 3: Deploy to GitHub Pages

1. **Create a new repository** on GitHub

2. **Create a `gh-pages` branch**:
```bash
git checkout -b gh-pages
```

3. **Copy only the frontend file**:
```bash
# Copy just the index.html to root
cp public/index.html index.html
```

4. **Commit and push**:
```bash
git add index.html
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

5. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Save

6. Your site will be at: `https://yourusername.github.io/repository-name`

## Alternative: Deploy Both Separately

### Frontend on GitHub Pages
- Only `index.html` needs to be on GitHub Pages
- Make sure API URL points to your backend

### Backend on Railway/Render/Fly.io
- Deploy the entire project (server.js, package.json, etc.)
- Enable CORS for your GitHub Pages domain

## Example Configuration

**Backend deployed at**: `https://expertfinder.up.railway.app`

**Frontend (index.html) line 64-68**:
```javascript
const API = 'https://expertfinder.up.railway.app/api';
```

**Backend (server.js) CORS configuration**:
```javascript
app.use(cors({
  origin: [
    'https://yourusername.github.io',
    'http://localhost:3000'
  ],
  credentials: true
}));
```

## Troubleshooting

**CORS Errors?**
- Make sure your backend allows your GitHub Pages domain in CORS
- Check browser console for exact error

**API Not Found?**
- Verify your backend is running: visit `https://your-backend-url/api/get-fields`
- Check the API constant in your frontend HTML

**Database Issues?**
- Make sure your hosting provider supports persistent storage
- Railway: Add a volume
- Render: Use persistent disk

## Testing Locally Before Deployment

1. Start backend: `npm start`
2. Open `public/index.html` in browser
3. Test all features work
4. Then deploy!
