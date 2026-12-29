# SmartDataManagerWebsite v1.0.0 — review draft

Separate static website for Marketplace support links. This does not replace
GoogleWorkspaceLab or change its deployment. It contains no real records or tokens.

## Before publishing
- Open assets/config.js and set appUrl to your exact deployed /exec link and
  supportEmail to an address you consent to publish. Do not publish credentials.
- The privacy and terms drafts are based on the supplied GoogleWorkspaceLab
  v1.0.0 source. Review against the live deployment, OAuth scopes, hosting,
  logs, data access, disclosures, retention, deletion/reset procedure and
  support commitments. Test deletion assistance and account isolation.
- Confirm the Google API Services User Data Policy and Limited Use compliance
  in practice; change the conditional wording in privacy.html to an affirmative
  statement of actual compliance only when verified (see linked policy).
- Review the terms for the intended jurisdiction and user group. Replace the
  draft notice in privacy.html and terms.html with the real effective date only
  after approval. Update policies before adding team datasets or real data.
- Keep the app owner-only until public access is ready and tested with another
  authorized account; use fictional data. Confirm Marketplace OAuth verification,
  least-privilege scope review and Google review requirements.
- Use a public support email you monitor. Preview and verify all pages.

## Local preview (Ubuntu / Termux)
Extract this ZIP in ~/Projects and open SmartDataManagerWebsite in code-server.
Run from the website directory:
    python3 -m http.server 8090 --bind 127.0.0.1
Open http://127.0.0.1:8090/ in Chrome. Ctrl+C stops the server.

## Publish the documentation only on GitHub Pages
Create a separate empty public repository named smart-data-manager-website
under your own GitHub account (do not add a README during creation if using git).
After review, upload the contents of this website directory (not the ZIP or its
parent folder), using GitHub Add file > Upload files, or git:
    git init -b main
    git add .
    git commit -m "Add Smart Data Manager documentation"
    git remote add origin https://github.com/YOUR_USERNAME/smart-data-manager-website.git
    git push -u origin main
Authenticate using GitHub's supported method. Never paste a token into the URL.
In repository Settings > Pages choose Deploy from a branch, main, /(root), Save.
Wait for the published URL shown by GitHub. Verify public access in an incognito
window. The expected project URL pattern is:
    https://YOUR_USERNAME.github.io/smart-data-manager-website/
Use the actual URL shown by GitHub:
- Developer Website URL: homepage (index.html)
- Terms of Service URL: terms.html
- Privacy Policy URL: privacy.html
- Support URL: support.html
- Help/Setup URL (optional): support.html

OAuth branding must use appropriate publicly accessible, verified domains;
Google may require domain ownership verification or a custom domain. Do not
claim verification or submit for review until Google accepts the domain and
all required production settings. The app's Universal Nav URL remains /exec.

Reference:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://developers.google.com/workspace/marketplace/create-listing
https://developers.google.com/workspace/workspace-api-user-data-developer-policy
