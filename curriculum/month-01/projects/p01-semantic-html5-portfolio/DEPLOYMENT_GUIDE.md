# DEPLOYMENT GUIDE (Free Hosting on GitHub Pages)

1. **Create GitHub Repository:**
   - Log into `github.com` → Click **+** → **New repository** → Name it `mern-week1-portfolio` (Public).
2. **Push Local Code:**
   ```bash
   cd path/to/your-portfolio
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mern-week1-portfolio.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Open your repo on GitHub → **Settings** → **Pages** (left sidebar).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select Branch: **`main`**, Folder: **`/ (root)`**, and click **Save**.
4. **Verify Live Site:**
   - Wait ~60 seconds, refresh **Pages**, and open `https://YOUR_USERNAME.github.io/mern-week1-portfolio/`.
   - Open DevTools (`F12`) on the live URL and verify `200 OK` on all 3 pages!
