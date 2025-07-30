# Complete GitHub + Vercel Deployment Guide
## Hercules Al Masa SFMS

This guide covers deploying your application using GitHub for version control and Vercel for automatic deployments.

---

## Part 1: Prepare Your Code

### 1.1 Create Production Environment File

Create `.env.production` in your root directory:
```bash
echo "VITE_API_URL=http://localhost:5000" > .env.production
```

### 1.2 Update .gitignore

Make sure `.gitignore` includes:
```
node_modules/
dist/
.env
.env.local
*.log
tmp/
attached_assets/
```

### 1.3 Verify vercel.json

Ensure `vercel.json` exists with:
```json
{
  "buildCommand": "npm run build:client",
  "outputDirectory": "dist/public",
  "installCommand": "npm install",
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

---

## Part 2: Push to GitHub

### 2.1 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the **+** icon → **New repository**
3. Name: `hercules-almasa-sfms`
4. Description: "Smart Factory Management System with PLC Integration"
5. Choose: **Private** (recommended) or Public
6. Do NOT initialize with README (you already have one)
7. Click **Create repository**

### 2.2 Initialize Git and Push

```bash
# Initialize git in your project
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Hercules Al Masa SFMS"

# Add GitHub remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/hercules-almasa-sfms.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2.3 Verify Upload

Go to your GitHub repository and confirm all files are uploaded.

---

## Part 3: Deploy to Vercel

### 3.1 Connect GitHub to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login (use "Continue with GitHub" for easy integration)
3. Click **"Add New Project"**
4. Click **"Import Git Repository"**

### 3.2 Import Your Repository

1. You'll see your GitHub repositories listed
2. Find `hercules-almasa-sfms` and click **Import**
3. If not visible, click "Add GitHub Account" to grant permissions

### 3.3 Configure Project

**Project Name**: 
- Default: `hercules-almasa-sfms`
- Change to: `hercules-almasa` (shorter URL)

**Framework Preset**:
- Select: **Other**

**Build and Output Settings**:
- Build Command: `npm run build:client`
- Output Directory: `dist/public`
- Install Command: `npm install`

**Environment Variables**:
Click "Add" and add:
- Name: `VITE_API_URL`
- Value: `http://localhost:5000`

### 3.4 Deploy

1. Click **Deploy**
2. Wait 2-3 minutes for build
3. You'll get a URL like: `https://hercules-almasa.vercel.app`

---

## Part 4: Configure Automatic Deployments

### 4.1 Production Branch

By default, Vercel deploys from `main` branch. Every push triggers deployment.

### 4.2 Preview Deployments

Create feature branches for testing:
```bash
git checkout -b feature/new-dashboard
# Make changes
git push origin feature/new-dashboard
```

Vercel creates preview URLs for each branch.

---

## Part 5: Set Up Local Backend

### 5.1 Clone for Local Development

On the client PC:
```bash
git clone https://github.com/USERNAME/hercules-almasa-sfms.git
cd hercules-almasa-sfms
```

### 5.2 Install Dependencies

```bash
npm install
```

### 5.3 Configure Environment

Create `.env`:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://postgres:HerculesAdmin2025@localhost:5432/hercules_sfms
CORS_ORIGIN=https://hercules-almasa.vercel.app
```

### 5.4 Set Up Database

```bash
# Windows: Install PostgreSQL from installer
# Linux: sudo apt install postgresql

# Create database
createdb hercules_sfms

# Run migrations
npm run db:push
```

### 5.5 Start Backend

```bash
# Build
npm run build

# Start
npm start
```

---

## Part 6: Update Frontend URL

### 6.1 Update Vercel Environment

1. Go to Vercel Dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Update `VITE_API_URL`:
   - For local testing: `http://localhost:5000`
   - For network access: `http://CLIENT_PC_IP:5000`

### 6.2 Redeploy After Changes

```bash
# Make changes locally
git add .
git commit -m "Update API configuration"
git push

# Vercel automatically deploys!
```

---

## Part 7: Domain Configuration (Optional)

### 7.1 Custom Domain

1. In Vercel Dashboard → **Settings** → **Domains**
2. Add your domain: `sfms.yourcompany.com`
3. Follow DNS configuration instructions

### 7.2 Update CORS

In backend `.env`:
```env
CORS_ORIGIN=https://sfms.yourcompany.com,https://hercules-almasa.vercel.app
```

---

## Part 8: Maintenance Workflow

### 8.1 Making Updates

```bash
# Pull latest changes
git pull

# Make changes
# ... edit files ...

# Test locally
npm run dev

# Commit and push
git add .
git commit -m "Add new PLC monitoring feature"
git push

# Vercel deploys automatically!
```

### 8.2 Rolling Back

```bash
# View deployment history in Vercel Dashboard
# Click "..." on any deployment → "Promote to Production"

# Or use Git
git revert HEAD
git push
```

---

## Part 9: Team Collaboration

### 9.1 Add Team Members

**GitHub**:
1. Go to repository → Settings → Manage access
2. Click "Add people"
3. Invite by username/email

**Vercel**:
1. Go to Dashboard → Settings → Team
2. Invite members
3. Set permissions

### 9.2 Branch Protection

```bash
# Protect main branch
# GitHub → Settings → Branches → Add rule
# - Require pull request reviews
# - Require status checks
```

---

## Part 10: CI/CD Best Practices

### 10.1 Pre-deployment Checks

Add `.github/workflows/check.yml`:
```yaml
name: Build Check
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
```

### 10.2 Environment Branches

```bash
# Development
git checkout -b dev
git push origin dev

# Staging  
git checkout -b staging
git push origin staging

# Production stays on main
```

Configure different Vercel projects for each environment.

---

## Advantages of GitHub Deployment

✅ **Version Control**: Track all changes
✅ **Automatic Deployments**: Push = Deploy
✅ **Rollback**: Easy revert to previous versions
✅ **Collaboration**: Multiple developers
✅ **Branch Previews**: Test before production
✅ **CI/CD Integration**: Automated testing
✅ **Free**: Both GitHub and Vercel free tiers

---

## Troubleshooting

### Build Fails on Vercel
```bash
# Check build logs in Vercel Dashboard
# Common issues:
- Missing dependencies: Check package.json
- Build command wrong: Verify vercel.json
- Node version: Set in Vercel settings
```

### CORS Errors
```bash
# Update backend .env
CORS_ORIGIN=https://your-app.vercel.app

# Restart backend
npm start
```

### Database Connection Issues
```bash
# Verify PostgreSQL is running
# Check DATABASE_URL in .env
# Ensure firewall allows connections
```

---

## Quick Reference Commands

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USER/REPO.git
git push -u origin main

# Daily workflow
git pull
# make changes
git add .
git commit -m "Description"
git push

# Create feature branch
git checkout -b feature/new-feature
git push origin feature/new-feature

# Merge to main
git checkout main
git merge feature/new-feature
git push
```

---

**Your app is now professionally deployed with GitHub + Vercel!**

Every push to main = Automatic deployment
No manual uploads needed!