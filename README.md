# Tasting Log — standalone app

Same app you've been using in Claude, packaged to run and be hosted on its
own — no Claude needed. Data is saved in your browser's local storage
instead of Claude's storage, so it lives on your device/browser.

## Fastest path: deploy without installing anything locally

1. Go to https://vercel.com (or https://netlify.com) and sign up free
   (GitHub login is easiest).
2. Create a new GitHub repository and upload this whole folder to it
   (GitHub's website lets you drag-and-drop files in the browser —
   no command line needed).
3. In Vercel/Netlify, choose "Import Project" / "Add new site" and pick
   that repository. Both auto-detect Vite projects — leave the default
   build settings.
4. Click Deploy. You'll get a live URL (e.g. `tasting-log.vercel.app`)
   in about a minute. That's your app, permanently online.

## If you're comfortable with a terminal

```
npm install
npm run dev        # test it locally at http://localhost:5173
npm run build       # produces a dist/ folder
```

Then either:
- Run `npx vercel` in this folder and follow the prompts, or
- Drag the `dist/` folder onto https://app.netlify.com/drop for an
  instant free URL, no account needed for a one-off deploy.

## Notes

- Your existing entries (the beers/wines you've logged in Claude) won't
  automatically appear here — Claude's storage and your browser's
  storage are separate. Use the Export button in the app (Claude
  version) to copy your data as JSON, then let me know if you want a
  quick "import" button added to this standalone version to paste it
  back in.
- Because storage here is per-browser, opening the app on your phone
  vs laptop will show different (empty) logs unless you add an import/
  export step between them, or later wire up a real shared database.
- Nothing about the design or features changed — same wishlist, atlas,
  export, everything.
