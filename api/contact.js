import express from 'express';
import nodemailer from 'nodemailer';

const app = express();
const recipient = 'projectskevv@gmail.com';
const allowedSubjects = new Set(['Project inquiry', 'Partnership', 'Press and media', 'Other']);

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));

app.use(async (req, res) => {
  if (req.method !== 'POST') {
    res.set('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST to send a message.' });
  }

  const { name, email, subject, message, website } = req.body || {};

  // Quietly accept bot submissions without sending them.
  if (typeof website === 'string' && website.trim()) return res.status(200).json({ ok: true });

  const cleanName = typeof name === 'string' ? name.replace(/[\u0000-\u001f\u007f]/g, ' ').trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  if (!cleanName || cleanName.length > 120 || !validEmail || cleanEmail.length > 254 ||
      !allowedSubjects.has(cleanSubject) || !cleanMessage || cleanMessage.length > 10000) {
    return res.status(400).json({ error: 'Check your details and message, then try again.' });
  }

  const user = process.env.MAIL_USER;
  const appPassword = process.env.MAIL_APP_PASSWORD;
  if (!user || !appPassword) {
    return res.status(503).json({ error: 'The contact form is not configured yet. Please try again later.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: appPassword.replace(/\s+/g, '') }
  });

  try {
    await transporter.sendMail({
      from: `Projectskevv Contact <${user}>`,
      to: recipient,
      replyTo: { name: cleanName, address: cleanEmail },
      subject: `[${cleanSubject}] Message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\n${cleanMessage}`
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact message delivery failed:', error.code || 'unknown error');
    return res.status(502).json({ error: 'We could not send your message right now. Please try again shortly.' });
  }
});

export default app;
