# SAP CPI AI — SKV
**SAP CPI AI — SKV** (Built by Sandeep Kumar Vattipally)

This project is a production-ready scaffold for an AI assistant focused on SAP Cloud Integration (iFlow + Groovy + Debug).
Replace the placeholder logo in `/public` with your logo file (`logo.png` or `logo.svg`).

## Quick start (Termux)
1. Install Node.js & Git:
   ```
   pkg update && pkg upgrade -y
   pkg install nodejs git -y
   ```
2. Set env vars (do not commit keys):
   ```
   export OPENAI_API_KEY="sk-..."
   export LLM_MODEL="gpt-4o-mini"
   ```
3. Install deps and run:
   ```
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

## Deploy to Vercel
1. Push to GitHub.
2. Import project in Vercel.
3. Add environment variable OPENAI_API_KEY in Vercel dashboard.
4. Deploy.

## Branding
Product: SAP CPI AI — SKV
Founder: Sandeep Kumar Vattipally

## Next steps
- Add GitHub & CPI tenant integration, RBAC, vector DB, billing.
- Add static validators and unit test generator.


## Git and Vercel CLI — Quick commands (Termux)
Below are exact commands to create a GitHub repo locally, push, and deploy to Vercel via CLI.

### Create repo and push
```bash
# from the project root (cpi-ai-web or sap-cpi-ai-skv)
git init
git add .
git commit -m "Initial SAP CPI AI — SKV"
# create the repo on GitHub via website and copy SSH URL, then:
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Deploy with Vercel CLI
```bash
npm i -g vercel
vercel login
# in project folder:
vercel init # optional - follow prompts
vercel env add OPENAI_API_KEY production
# deploy
vercel --prod
```

## Branding & Marketing quick checklist
- Replace `/public/logo.svg` with final high-res logo.
- Update site meta description and title to include keywords: "SAP CPI", "iFlow", "Groovy", "CPI AI", "Sandeep Kumar Vattipally".
- Create GitHub organization or repo `sap-cpi-ai-skv` and use that name in README and site footer.
- Add a short demo video + README badges for credibility.



Landing page created: /landing (SEO meta tags included). Replace contact email in the landing page with your real email.
