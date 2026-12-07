# Contact form email setup

The contact form posts to `/api/contact`, a small Express endpoint. It sends
messages to `projectskevv@gmail.com` using Gmail and Nodemailer. No email service
provider is used.

## Configure Vercel

1. In the Google account for `projectskevv@gmail.com`, enable 2-Step Verification
   and create a Google App Password for Mail.
2. In the Vercel project settings, add these Environment Variables for
   Production (and Preview if you want to test preview deployments):
   - `MAIL_USER` = `projectskevv@gmail.com`
   - `MAIL_APP_PASSWORD` = the generated App Password
3. Redeploy so the function receives the variables.

Keep the App Password in Vercel settings. Do not commit it or put it in browser
code. The form uses the visitor's address as `Reply-To`, so replies go back to
the person who submitted the message.
