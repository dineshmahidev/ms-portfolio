import { Resend } from 'resend';
import 'dotenv/config';

const apiKey = process.env.RESEND_API_KEY;

if (!apiKey) {
  console.error('Error: RESEND_API_KEY not found in environment.');
  process.exit(1);
}

const resend = new Resend(apiKey);

async function sendEmail() {
  try {
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'msinfotecherode@gmail.com',
      subject: 'Hello World',
      html: '<p>Congrats on sending your <strong>first email</strong>!</p>',
    });

    if (error) {
      console.error('Failed to send email:', error);
      return;
    }

    console.log('Email sent successfully!');
    console.log('Email ID:', data?.id);
  } catch (err) {
    console.error('Unexpected error:', err);
  }
}

sendEmail();

