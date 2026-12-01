# VINLAY website

Static website for VINLAY: eight HTML pages, one stylesheet, one script and the images. No build step or server code. Any static host can serve it.

```
index.html                  Home
solutions.html              Solutions
adaptive-intelligence.html  Adaptive Intelligence
industries.html             Industries
projects.html               Projects
insights.html               Insights
about.html                  About
contact.html                Contact (the form opens the visitor's email app)
css/site.css  js/site.js  img/  favicon.svg
```

## Put it on your own domain with GitHub Pages (free)

1. **Buy a domain.** Use any registrar, for example Cloudflare, Namecheap or Porkbun (e.g. `vinlay.com` or `vinlay.ai`).
2. **Create a public repository** in the VINLAY-Research organization, for example `vinlay-website`. On GitHub's free plan, Pages only works for public repositories. Keep the research repo private and separate.
3. **Upload these files** to the repository's root. You can drag them in on GitHub's "Add file → Upload files" page, or push them:
   ```
   cd vinlay-website
   git init && git add . && git commit -m "VINLAY website"
   git branch -M main
   git remote add origin https://github.com/VINLAY-Research/vinlay-website.git
   git push -u origin main
   ```
4. **Turn on Pages.** In the repository, open Settings → Pages, set Source to "Deploy from a branch", then choose `main` and `/ (root)`. A few minutes later the site is live at `https://vinlay-research.github.io/vinlay-website/`.
5. **Connect the domain.** On that same Pages screen, enter your domain under Custom domain and save. Then add these records in your registrar's DNS settings:
   - `A` records for the bare domain, pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - a `CNAME` record for `www` pointing to `vinlay-research.github.io`

   When the DNS check passes, tick **Enforce HTTPS**. DNS can take up to a day to spread.

## Editing

Each page is plain HTML. Change the text directly in the `.html` file and upload it again. Shared styles are in `css/site.css`.

## Before launch

- Industries photos show illustrative dashboard figures; the page carries a note that they are not VINLAY results. Replace them when you have your own images.
- The Projects text for R001 names post-injury and post-surgery athletes. Get a regulatory review before using it for marketing.
- There is no privacy policy yet. Add one if the site starts collecting data (for example analytics or a hosted form).
