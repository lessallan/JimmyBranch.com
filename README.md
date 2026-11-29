# JimmyBranch.com

Static website hosted on GitHub Pages, published from the root of `main`.

Edit `index.html` and push to `main` to publish updates. No build dependencies are required.

Intended custom domain: `jimmybranch.com`.

## Local preview

Run `python3 -m http.server 4173 --bind 127.0.0.1` and open http://127.0.0.1:4173.

The gallery includes 13 photos, responsive JPEG copies, and a keyboard- and touch-accessible photo viewer. Originals remain unchanged in Downloads. Photo source names are recorded in `assets/photos/sources.json`.

## Google Analytics and Search Console

- The GA4 Measurement ID for `https://jimmybranch.com` is configured in `analytics.js`. The tag loads only on the live HTTPS domain. If the web stream changes, update `measurementId` using Admin → Data streams in Google Analytics.
- After publishing, visit the live homepage and check GA4 Realtime for a page view. Click the repair request link and look for `repair_form_click`. This event measures opens of the external Google Form. The form handles submissions separately.
- In the verified Google Search Console property, submit `https://jimmybranch.com/sitemap.xml` under Sitemaps after publishing.
