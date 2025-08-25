# Deploy to Render.com

Your portfolio website is now configured for Render.com deployment with a PostgreSQL database.

## What's Changed

✅ **Database Storage**: Switches from in-memory to PostgreSQL in production
✅ **Auto Migrations**: Database tables are created automatically on deployment
✅ **Render Configuration**: `render.yaml` sets up web service and database
✅ **Production Ready**: Proper environment variable handling

## Deployment Steps

1. **Push to GitHub**
   - Create a new repository on GitHub
   - Push all your code to the repository

2. **Connect to Render**
   - Go to [render.com](https://render.com)
   - Sign up/login with your GitHub account
   - Click "New" → "Blueprint"
   - Connect your repository
   - Render will automatically detect the `render.yaml` file

3. **Deploy**
   - Review the services (web app + database)
   - Click "Apply" to start deployment
   - Your app will be live at `https://your-app-name.onrender.com`

## What's Included (Free Tier)

- ✅ Web service hosting
- ✅ PostgreSQL database 
- ✅ HTTPS certificate
- ✅ Custom domain support (optional)
- ✅ Automatic deploys from GitHub

## Database Features

- Reviews are now permanently stored
- Merchandise signups are saved 
- Email duplicate checking works
- Data persists between deployments

## Local Development

Your app still works locally with in-memory storage for testing.
Run `npm run dev` as usual - no changes needed!