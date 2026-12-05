# babuy-ai-tiktok

Static website for the TikTok for Developers app **"Babuy AI"** (owner: KenzyAlfa).

The site hosts the app's public pages, served by GitHub Pages at
https://kenzyalfa.github.io/babuy-ai-tiktok/ :

- `index.html` — short description of the app
- `terms.html` — Terms of Service
- `privacy.html` — Privacy Policy
- `callback.html` — OAuth redirect page: displays the `?code=` from the URL
  so the owner can copy it and send it to Babuy AI. It stores and sends
  nothing anywhere.

The app's only function is to upload the owner's own original videos to the
owner's own TikTok inbox as drafts, through the TikTok Content Posting API
in Upload mode (scope `video.upload`). It never posts publicly on its own.
