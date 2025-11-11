# Push SmartUpsell AI to GitHub

## Quick Setup Guide

Follow these steps to publish your SmartUpsell AI code to GitHub.

---

## Step 1: Create GitHub Repository

1. Go to https://github.com
2. Click the **+** icon (top right) → **New repository**
3. Fill in details:
   - **Repository name**: `smartupsell-ai` (or your preferred name)
   - **Description**: `AI-powered upsell recommendations for Shopify products`
   - **Visibility**: Choose Public or Private
   - ⚠️ **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **Create repository**
5. Copy the repository URL (e.g., `https://github.com/YOUR-USERNAME/smartupsell-ai.git`)

---

## Step 2: Push Code from Replit

### Option A: Using Replit Shell

1. Open the **Shell** tab in Replit
2. Run these commands one by one:

```bash
# Configure git (replace with your details)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: SmartUpsell AI - Shopify app with AI-powered upsells"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/smartupsell-ai.git

# Push to GitHub (main branch)
git push -u origin main
```

**Note:** Replace:
- `Your Name` with your actual name
- `your.email@example.com` with your GitHub email
- `YOUR-USERNAME` with your GitHub username
- `smartupsell-ai` with your repository name

### Option B: Download and Push Locally

1. **Download from Replit:**
   - Click **⋮** (three dots) → **Download as zip**
   - Extract the zip file on your computer

2. **Push to GitHub:**
   ```bash
   cd path/to/smartupsell-ai
   git init
   git add .
   git commit -m "Initial commit: SmartUpsell AI"
   git remote add origin https://github.com/YOUR-USERNAME/smartupsell-ai.git
   git push -u origin main
   ```

---

## Step 3: Verify on GitHub

1. Go to your repository: `https://github.com/YOUR-USERNAME/smartupsell-ai`
2. You should see all your files
3. Check that README.md displays correctly

---

## Step 4: Add Repository Secrets (Important!)

⚠️ **Never commit API keys to GitHub!**

To keep your secrets secure:

1. Go to repository **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add these secrets (for GitHub Actions, if needed):
   - `SHOPIFY_API_KEY`
   - `SHOPIFY_API_SECRET`
   - `OPENAI_API_KEY`
   - `SESSION_SECRET`

---

## Step 5: Update README (Optional)

You may want to update the README.md to include:

```markdown
## 🚀 Live Demo

This app is deployed at: [Your deployment URL]

## 📦 Installation

See [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) for detailed setup instructions.

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📄 License

MIT License - see LICENSE file for details
```

---

## Common Issues & Solutions

### Authentication Error

If you get authentication errors:

**For HTTPS:**
```bash
# GitHub will prompt for credentials
# Use a Personal Access Token instead of password
```

**To create a Personal Access Token:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Select scopes: `repo` (full control)
4. Copy token and use it as your password

**For SSH (recommended):**
```bash
# Change remote URL to SSH
git remote set-url origin git@github.com:YOUR-USERNAME/smartupsell-ai.git

# Make sure you have SSH key set up
# Follow: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

### "Main" vs "Master" Branch

If your GitHub uses `master` instead of `main`:

```bash
# Rename branch
git branch -M main

# Or push to master
git push -u origin master
```

### Already Committed Secrets?

If you accidentally committed API keys:

1. **Remove from code** and use environment variables
2. **Rotate the keys** immediately (generate new ones)
3. **Clean git history:**
   ```bash
   # Use BFG Repo Cleaner or git filter-repo
   # See: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
   ```

---

## Recommended GitHub Repository Setup

### Add a License

1. Go to your repository on GitHub
2. Click **Add file** → **Create new file**
3. Type `LICENSE` as filename
4. Click **Choose a license template**
5. Select **MIT License** (recommended for open source)
6. Fill in your name and year
7. Commit the file

### Add Topics/Tags

1. Go to repository settings
2. Under "About", click ⚙️ (gear icon)
3. Add topics: `shopify`, `shopify-app`, `ai`, `openai`, `upsell`, `ecommerce`, `nodejs`, `typescript`, `react`

### Enable GitHub Pages (for documentation)

If you want to host documentation:

1. Settings → Pages
2. Source: Deploy from branch
3. Branch: `main` / folder: `docs` or `/` (root)
4. Save

---

## Clone on Another Machine

Once pushed to GitHub, you or others can clone:

```bash
git clone https://github.com/YOUR-USERNAME/smartupsell-ai.git
cd smartupsell-ai
npm install
```

Then add environment variables and run:
```bash
npm run dev
```

---

## Continuous Deployment (Optional)

To auto-deploy when you push to GitHub:

### For Render:
1. Connect your GitHub repo in Render dashboard
2. Enable auto-deploy on push

### For Vercel:
```bash
vercel --prod
# Follow prompts to connect GitHub
```

### For Fly.io:
```bash
fly launch
# Connect GitHub repo when prompted
```

---

## Next Steps

After pushing to GitHub:

- ✅ Add repository description and topics
- ✅ Add LICENSE file
- ✅ Update README with your deployment URL
- ✅ Star your own repository! ⭐
- ✅ Share with others
- ✅ Set up continuous deployment (optional)

---

**Need Help?**

- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/book/en/v2
- GitHub Desktop (GUI): https://desktop.github.com

