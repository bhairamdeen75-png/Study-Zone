# Study Zone — updated official website

Responsive static website for Study Zone / TEAMVB, deployed with GitHub Pages Actions.

## Repository and live URL

- Repository: `bhairamdeen75-png/Study-Zone`
- Live URL: https://bhairamdeen75-png.github.io/Study-Zone/
- Branch: `main`
- App download: https://github.com/bhairamdeen75-png/studyzone-releases/releases/latest

Keep the repository name exactly `Study-Zone`. Website links are relative, so the project URL works without a custom domain.

## Files in this update

- `index.html` — homepage, feature overview, original app screenshot gallery, download popup and download CTAs
- `help-support.html` — separate support page with contact form and help channels
- `thank-you.html` — post-submission landing page
- `privacy.html` — privacy policy updated to disclose the support form processor
- `terms.html` — terms updated for the support form processor
- `styles.css` — shared responsive styles
- `app.js` — navigation, footer year and download popup
- `images/` — five app screenshots supplied for the feature gallery; personal profile details are obscured
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow
- `favicon.png` — your original Study Zone app logo is expected in the repository root; **not included or overwritten by this ZIP**

## Support form activation (important — do once)

The static site uses FormSubmit to deliver support form entries to `teamvb27@gmail.com`. GitHub Pages cannot send email directly by itself.

1. Upload and deploy these files to the existing repository.
2. Open the live `Help & Support` page and submit one genuine test request.
3. FormSubmit will send an activation/confirmation email to `teamvb27@gmail.com` the first time the endpoint is used. Open that inbox and click the activation link.
4. After the inbox is activated, future form submissions will be forwarded to `teamvb27@gmail.com`. The form redirects to `thank-you.html` after submission.

FormSubmit is an external service. Its own terms and privacy policy apply to the support form data. The website privacy policy discloses this.

## Social links

- WhatsApp Community: https://chat.whatsapp.com/FMwaF18mpAt3hbp2JpV8MX?s=cl&p=a&iam=2
- Telegram: https://t.me/theteamvb
- X: https://x.com/theteamvb

## Deploy

In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Upload the ZIP contents into the repository root (merge/replace website files), then commit and push to `main`. The updated workflow copies the Help & Support page, thank-you page and `images/` gallery folder into the Pages artifact. It should deploy automatically after the push. Do not delete `favicon.png` from the repository.

## Before public/publisher review

Privacy and terms are operational drafts, not a legal audit. Confirm the actual app authentication, OTP, AI, hosting, notification and advertising providers and data flows. Do not claim Live Chat is end-to-end encrypted: the supplied product details say E2E encryption is planned/coming soon. Confirm content distribution rights for study material. Never commit API keys, passwords or private user records.
