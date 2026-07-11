# Contact Form Setup

The contact form (`src/components/Contact.jsx`) works out of the box using a `mailto:` fallback —
submitting it opens the visitor's email client pre-filled with their message. No setup required.

To send messages directly (no email client popup) via [EmailJS](https://www.emailjs.com/):

1. Create a free account at https://dashboard.emailjs.com/
2. Add an Email Service (e.g. Gmail) → note the **Service ID**.
3. Create an Email Template with variables `{{from_name}}`, `{{from_email}}`, `{{message}}` → note the **Template ID**.
4. Go to Account → General → note your **Public Key**.
5. Copy `.env.example` to `.env.local` and fill in the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```
6. Restart the dev server. The form will now send through EmailJS automatically —
   no code changes needed.
7. If deploying (e.g. Vercel), add the same three variables under Project Settings → Environment Variables.

---

## Other placeholders to fill in

Search `src/data/portfolioData.js` for `REPLACE_ME`:

- `profile.socials.linkedin` — your LinkedIn URL
- `profile.resumeUrl` — add a `resume.pdf` file to `/public` (currently points to `/resume.pdf`, which doesn't exist yet)
- `profile.socials.github` — verify this is your correct GitHub profile URL
- `projects[].github` / `projects[].live` — real repo and live demo links for StudyTrack, VroomEase, and ParseIT Hub (live demo can be left blank to hide the button)
