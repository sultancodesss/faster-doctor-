# Submit in 10 minutes — step by step

You need 3 links on Hack2Skill before 2:00 PM: **GitHub repo + deployed link + LinkedIn post**.

## 1. Add the files to your repo (5 min) — repo already exists ✅

Your repo: https://github.com/sultancodesss/faster-doctor- (public, currently empty)

1. Open the repo on your phone
2. Tap **Add file → Create new file**
3. Name it exactly `index.html`, open the Fasal Doctor files page, tap **Copy index.html**, paste into the editor, **Commit changes**
4. Repeat for each of the 11 text files (Add file → Create new file each time)
5. Then **Add file → Upload files** for the 3 images: `icon-192.png`, `icon-512.png`, `app-screenshot.png` (long-press them on the files page to save first)

Or with git, from inside the folder:

```bash
git add -A && git commit -m "Fasal Doctor - AI crop health checker"
git branch -M main
git remote add origin https://github.com/sultancodesss/faster-doctor-.git
git push -u origin main
```

## 2. Deploy on GitHub Pages (2 min)

1. In the repo: **Settings → Pages**
2. Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → Save
3. Wait ~1 minute, refresh — your live link is:
   `https://sultancodesss.github.io/faster-doctor-/`
4. Open it once — the app now works offline forever on that phone.

## 3. Free AI key (2 min) — so the live demo actually analyzes photos

1. Open https://aistudio.google.com/apikey (any Google account)
2. **Create API key** → copy
3. Open your deployed app → **Settings** tab → paste → Save

## 4. LinkedIn post (3 min)

Use `LINKEDIN_POST.md` — paste the repo + live links in, attach a screenshot of the app on your phone, post it, copy the post URL.

## 5. Submit on Hack2Skill

Paste: GitHub repo link + deployed link + LinkedIn post link. **Only the latest attempt counts** — you can resubmit if you improve anything.
