# Biology & Bioinformatics Study Notes

AI-powered study notes app built from your lecture slides.

## Deploy to Vercel

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy
```bash
cd bio-notes
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? (select your account)
- Link to existing project? **N**
- Project name: **bio-notes** (or anything you like)
- Directory: **./** (current directory)
- Override settings? **N**

### 3. Add your Anthropic API Key

After deploying, go to your **Vercel Dashboard → Project → Settings → Environment Variables**

Add:
- **Name:** `ANTHROPIC_API_KEY`
- **Value:** `sk-ant-...` (your Anthropic API key)
- **Environment:** Production, Preview, Development

Then redeploy:
```bash
vercel --prod
```

### 4. Done!
Your app will be live at `https://bio-notes-xxxx.vercel.app`

## Project Structure
```
bio-notes/
├── api/
│   └── generate.js      ← Serverless API proxy (keeps API key secure)
├── public/
│   ├── index.html        ← Main HTML
│   ├── style.css         ← Styles (light + dark mode)
│   ├── data.js           ← Syllabus data from your PPT slides
│   └── app.js            ← Frontend logic
├── vercel.json           ← Vercel config
└── README.md
```

## Get an Anthropic API Key
Visit https://console.anthropic.com → API Keys → Create Key
