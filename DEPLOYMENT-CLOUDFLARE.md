# Deploying to Cloudflare Pages & Connecting `mravariya.pw` (Unstoppable Domains)

This guide walks you through publishing the website to **Cloudflare Pages** and routing your custom domain **`mravariya.pw`** (registered via Unstoppable Domains).

---

## Part 1: Push Project to GitHub

If you haven't already pushed this repository to your GitHub account:

1. Create a new repository on [GitHub](https://github.com/new) (e.g. `portfolio` or `mahesh-portfolio`).
2. In your terminal, link and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```

---

## Part 2: Deploy on Cloudflare Pages (Free & Global Edge)

1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and log in (or create a free account).
2. In the left navigation, click **Workers & Pages**.
3. Click the **Create Application** button, then select the **Pages** tab.
4. Click **Connect to Git** and authorize your GitHub account.
5. Select your repository and click **Begin setup**.
6. In the **Build settings** section:
   - **Project name**: `mravariya-portfolio` (or your choice)
   - **Production branch**: `main`
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
7. In **Environment variables (advanced)**, add:
   - Variable name: `NODE_VERSION`
   - Value: `22`
8. Click **Save and Deploy**.
9. Cloudflare will build the site in ~45 seconds and give you a free live URL:
   `https://mravariya-portfolio.pages.dev`

---

## Part 3: Connect Custom Domain `mravariya.pw`

### Step A: Add Domain in Cloudflare Pages
1. In your Cloudflare Pages project overview, click the **Custom domains** tab.
2. Click **Set up a custom domain**.
3. Type: `mravariya.pw` and click **Continue**.
4. (Optional) Repeat to also add `www.mravariya.pw`.
5. Cloudflare will display the DNS instructions:
   - Target CNAME: `<your-project-name>.pages.dev`

---

### Step B: Configure DNS in Unstoppable Domains
Because `.pw` is an ICANN top-level domain registered through Unstoppable Domains, you have full DNS control:

1. Log into your account at [Unstoppable Domains](https://unstoppabledomains.com/).
2. Go to **My Domains** and select **mravariya.pw**.
3. Click **Manage** → **DNS Records** (or **Manage Domain**).
4. Add the following records:

| Type | Name / Host | Target / Value | TTL |
| :--- | :--- | :--- | :--- |
| **CNAME** | `@` (or `mravariya.pw`) | `<your-project-name>.pages.dev` | Auto / 1 Hour |
| **CNAME** | `www` | `<your-project-name>.pages.dev` | Auto / 1 Hour |

> **Alternative (Full Cloudflare DNS Proxy):**
> If Unstoppable Domains gives you the option to change Nameservers (under **Nameservers**), you can point them to Cloudflare's free nameservers. Cloudflare will then automatically manage SSL certificates, DDoS mitigation, and instantaneous caching.

---

## Part 4: Verification & SSL Activation

1. Once the DNS record is saved in Unstoppable Domains, return to the **Custom domains** tab in Cloudflare Pages.
2. Cloudflare will detect the DNS record and automatically issue a free **Universal SSL/TLS Certificate** for HTTPS.
3. Your portfolio is now live at:
   - **`https://mravariya.pw`**
   - **`https://www.mravariya.pw`**

---

## Part 5: Future Book & Post Publishing Workflow

Every time you want to publish a new post or reflection:
1. Simply add a `.md` file to `src/content/books/` (e.g. `src/content/books/my-new-post.md`).
2. Add any pictures to `public/images/`.
3. Commit and push:
   ```bash
   git add .
   git commit -m "feat: publish new blog post"
   git push
   ```
4. Cloudflare Pages automatically detects the push and publishes your post live to `mravariya.pw` in seconds!

