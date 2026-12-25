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
- Every 14 days at least, open each live property in /admin and update "Availability last confirmed" (or set Status to Rented / sold). Unconfirmed homes hide themselves.
- /admin -> HB Rental -> Properties: add, edit or remove listings and upload photos (first photo = cover). Publish.
- /admin -> Site settings: WhatsApp number, phone, email, address, hero photo.
- Netlify -> Forms: "visit" = visit requests, "owner-lead" = owners who want to list (including rent-estimator leads), "alert" = tenants who want WhatsApp alerts, "paperwork" = rent agreement and verification requests, "referral" = people who took a referral code. Visits, owner leads and paperwork requests show the referral code a friend entered in the "ref" field.
  Forms -> Form notifications -> add an email notification to get each one by email.
- After you publish in /admin, the live site updates in about a minute.


## Refer and earn
Visitors get a code like HBRAVI1234 and share it on WhatsApp. Friends enter it when they book a visit,
list a property or ask for paperwork help, or open your site with ?ref=CODE at the end of the link and it fills in by itself.
Set the reward, the friend's discount and your website link in /admin -> Site settings.
To pay a reward: in Netlify Forms, find the code in the "ref" field of visit or paperwork submissions,
check the friend moved in, then pay the person in the "referral" form with that code.
