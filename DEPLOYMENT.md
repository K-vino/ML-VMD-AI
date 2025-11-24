# ML VMD AI - Deployment Guide

## 🚀 Deployment Options

### Option 1: Frontend on Netlify + Backend on Render

#### Frontend Deployment (Netlify)

1. **Prepare Frontend**
```bash
cd frontend
# No build needed - static HTML
```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `frontend` folder
   - Or connect GitHub repo:
     - Build command: (leave empty)
     - Publish directory: `frontend`

3. **Configure**
   - Set custom domain (optional)
   - Enable HTTPS (automatic)

#### Backend Deployment (Render)

1. **Prepare Backend**
```bash
cd backend
# Ensure requirements.txt is up to date
```

2. **Create `render.yaml`** (optional)
```yaml
services:
  - type: web
    name: ml-vmd-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: gunicorn app:app
    envVars:
      - key: GEMINI_API_KEY
        sync: false
```

3. **Deploy to Render**
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect GitHub repo
   - Settings:
     - Name: `ml-vmd-api`
     - Environment: `Python 3`
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `gunicorn app:app --bind 0.0.0.0:$PORT`
     - Instance Type: Free

4. **Set Environment Variables**
   - Add `GEMINI_API_KEY`
   - Add `PORT` (usually auto-set)

5. **Update Frontend API URLs**
   - In `frontend/js/playground.js`, `frontend/js/main.js`
   - Replace `http://localhost:5000` with your Render URL
   - Example: `https://ml-vmd-api.onrender.com`

---

### Option 2: Full Stack on Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Create `vercel.json`**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/app.py",
      "use": "@vercel/python"
    },
    {
      "src": "frontend/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "backend/app.py"
    },
    {
      "src": "/(.*)",
      "dest": "frontend/$1"
    }
  ]
}
```

3. **Deploy**
```bash
vercel --prod
```

---

### Option 3: AWS EC2 (Full Control)

#### 1. Launch EC2 Instance
- Ubuntu 22.04 LTS
- t2.micro (free tier)
- Open ports: 80, 443, 5000

#### 2. Connect and Setup
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3-pip python3-venv -y

# Install Nginx
sudo apt install nginx -y

# Install Node.js (for frontend build tools if needed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y
```

#### 3. Setup Backend
```bash
# Clone repo
git clone https://github.com/K-vino/ML-VMD-AI.git
cd ML-VMD-AI/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
nano .env
# Add: GEMINI_API_KEY=your_key_here

# Test
python app.py
```

#### 4. Setup Frontend
```bash
cd ../frontend
# Copy files to nginx directory
sudo cp -r * /var/www/html/
```

#### 5. Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/ml-vmd
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /var/www/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/ml-vmd /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Setup PM2 for Backend
```bash
sudo npm install -g pm2

cd ~/ML-VMD-AI/backend
pm2 start app.py --name ml-vmd-api --interpreter python3
pm2 save
pm2 startup
```

#### 7. Setup SSL (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

---

## 🔐 Environment Variables

### Required
```env
GEMINI_API_KEY=AIzaSyACAdv4Hl5Bqx3uKqwBE8j2RA7MWCWl98k
```

### Optional
```env
PORT=5000
FLASK_ENV=production
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:pass@host:5432/db
```

---

## 🧪 Testing Before Deployment

### 1. Test Backend Locally
```bash
cd backend
python app.py

# Test endpoints
curl http://localhost:5000/api/algorithms
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Explain linear regression"}'
```

### 2. Test Frontend Locally
```bash
cd frontend
python -m http.server 8000
# Open http://localhost:8000
```

### 3. Test Integration
- Upload a dataset
- Train a model
- Generate a certificate
- Chat with AI
- Take a quiz

---

## 📊 Performance Optimization

### Frontend
1. **Minify CSS/JS**
```bash
# Install minifier
npm install -g minify

# Minify files
minify frontend/css/style.css > frontend/css/style.min.css
minify frontend/js/main.js > frontend/js/main.min.js
```

2. **Enable Caching**
   - Add cache headers in Nginx
   - Use CDN for static assets

3. **Lazy Loading**
   - Load images on scroll
   - Defer non-critical JS

### Backend
1. **Use Gunicorn with Workers**
```bash
gunicorn app:app --workers 4 --bind 0.0.0.0:5000
```

2. **Enable Caching**
```python
from flask_caching import Cache
cache = Cache(app, config={'CACHE_TYPE': 'simple'})
```

3. **Database Connection Pooling**
```python
from sqlalchemy.pool import QueuePool
```

---

## 🔍 Monitoring

### 1. Setup Logging
```python
import logging
logging.basicConfig(level=logging.INFO)
```

### 2. Error Tracking (Sentry)
```bash
pip install sentry-sdk
```

```python
import sentry_sdk
sentry_sdk.init(dsn="your-sentry-dsn")
```

### 3. Analytics (Google Analytics)
Add to `frontend/index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

---

## 🛡️ Security Checklist

- [ ] Use HTTPS (SSL certificate)
- [ ] Hide API keys (environment variables)
- [ ] Enable CORS properly
- [ ] Sanitize user inputs
- [ ] Rate limiting on API
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF tokens (if using forms)
- [ ] Regular dependency updates
- [ ] Backup database regularly

---

## 📱 Mobile Optimization

1. **Responsive Design** ✅ (Already implemented)
2. **Touch-friendly buttons** ✅
3. **Fast loading** (optimize images)
4. **PWA Support** (optional)

---

## 🔄 CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=frontend
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## 🎯 Post-Deployment Checklist

- [ ] Test all pages
- [ ] Verify API endpoints
- [ ] Check mobile responsiveness
- [ ] Test AI features
- [ ] Verify certificate generation
- [ ] Test file uploads
- [ ] Check analytics
- [ ] Monitor error logs
- [ ] Test different browsers
- [ ] Verify SSL certificate

---

## 📞 Support

If you encounter issues:
1. Check logs
2. Verify environment variables
3. Test locally first
4. Contact: vk5571859@gmail.com

---

## 🎉 Launch Checklist

- [ ] Backend deployed and running
- [ ] Frontend deployed and accessible
- [ ] API URLs updated in frontend
- [ ] Environment variables set
- [ ] SSL certificate active
- [ ] Analytics configured
- [ ] Error tracking enabled
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Documentation updated

---

**Ready to launch!** 🚀

Created by VINO K
Email: vk5571859@gmail.com
Portfolio: kvino.netlify.app
