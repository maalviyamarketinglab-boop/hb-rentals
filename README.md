# HB Rental website (Netlify)

## Put it online
1. Create free accounts at github.com and netlify.com.
2. On GitHub: New repository -> name it `hb-rental` -> Create.
   Click "uploading an existing file", drag in everything inside this folder
   (index.html, app.js, netlify.toml, README.md and the admin, content, images folders) -> Commit changes.
3. On Netlify: Add new project -> Import an existing project -> GitHub -> pick `hb-rental`.
   Leave the build command empty, publish directory `.` -> Deploy.
4. Netlify -> Project configuration -> Identity -> Enable Identity.
   Set Registration to "Invite only". Under Services, enable Git Gateway.
5. Identity tab -> Invite users -> enter your email. Open the email, accept, set a password.
6. Go to https://YOUR-SITE.netlify.app/admin and log in.

## Daily use
- /admin -> HB Rental -> Properties: add, edit or remove listings and upload photos (first photo = cover). Publish.
- /admin -> Site settings: WhatsApp number, phone, email, address, hero photo.
- Netlify -> Forms: "visit" = visit requests, "owner-lead" = owners who want to list.
  Forms -> Form notifications -> add an email notification to get each one by email.
- After you publish in /admin, the live site updates in about a minute.
