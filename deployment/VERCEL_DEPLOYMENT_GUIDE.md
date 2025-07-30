# Deploying Hercules SFMS to Vercel

## Step 1: Prepare Frontend for Production

### Create production environment file:
```bash
# Create this file in the root directory
echo "VITE_API_URL=http://localhost:5000" > .env.production
```

This tells the frontend to connect to the local backend.

## Step 2: Build Frontend Only

```bash
# Build just the frontend
npm run build:client
```

This creates the `dist/public` folder with your static files.

## Step 3: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd dist/public
vercel --prod
```

3. **Follow prompts:**
- Create account (if needed)
- Set up new project
- Accept all defaults
- Get your URL: `https://your-project.vercel.app`

### Option B: Using GitHub

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repo
5. Configure:
   - Framework Preset: `Other`
   - Build Command: `npm run build:client`
   - Output Directory: `dist/public`
   - Install Command: `npm install`
6. Add environment variable:
   - `VITE_API_URL` = `http://localhost:5000`
7. Deploy

### Option C: Drag & Drop

1. Build locally: `npm run build:client`
2. Go to [vercel.com](https://vercel.com)
3. Drag the `dist/public` folder to the dashboard
4. Done!

## Step 4: Configure Vercel Settings

### Add vercel.json (for better routing):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

## Step 5: Test Your Deployment

1. Open your Vercel URL
2. You'll see the UI load perfectly
3. API calls will fail (expected - no backend yet)

## Step 6: Set Up Local Backend

On the client PC:

1. **Extract backend files**
```bash
# Use the hercules-sfms-local-deployment.tar.gz
tar -xzf hercules-sfms-local-deployment.tar.gz
cd hercules-sfms
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
Create `.env`:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/hercules_sfms
CORS_ORIGIN=https://your-project.vercel.app
```

4. **Start backend**
```bash
npm run build
npm start
```

## Complete Setup Test

1. On client PC, open browser
2. Go to: `https://your-project.vercel.app`
3. UI loads from Vercel
4. API connects to `localhost:5000`
5. Everything works!

## Important Notes

- Frontend updates: Just run `vercel --prod` again
- Backend must run on client PC for PLC access
- Users must access from PC running backend
- Or configure firewall for network access

## Troubleshooting

### "API connection failed"
- Check backend is running: `http://localhost:5000`
- Check CORS_ORIGIN in backend .env
- Check browser console for errors

### "Cannot connect to database"
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Run: `npm run db:push`

Your free Vercel URL is now ready!