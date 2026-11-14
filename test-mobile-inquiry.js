import { Resend } from 'resend';
import 'dotenv/config';

const apiKey = process.env.RESEND_API_KEY;
const resend = new Resend(apiKey);

async function run() {
  const bookingId = 'MS-' + Math.floor(100000 + Math.random() * 900000);

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 2px solid #0A0A0A; border-radius: 16px; background: #FFFFFF;">
      <div style="background: #FFD200; padding: 18px 22px; border-radius: 12px; border: 2px solid #0A0A0A; margin-bottom: 22px;">
        <span style="display: inline-block; background: #0A0A0A; color: #FFFFFF; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px; text-transform: uppercase;">Client Inquiry • ID: #${bookingId}</span>
        <h2 style="margin: 8px 0 0; color: #0A0A0A; font-size: 22px; font-weight: 900;">React Native &amp; Expo Mobile App Development</h2>
        <p style="margin: 4px 0 0; color: #0A0A0A; font-size: 13px; font-weight: 700;">MS INFOTECH Mobile &amp; Cloud Engineering</p>
      </div>

      <h3 style="font-size: 14px; text-transform: uppercase; color: #71717A; margin: 0 0 10px;">Client Contact Details</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; background: #FAFAFA; border: 1.5px solid #0A0A0A; border-radius: 10px;">
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold; width: 40%;">Client Name:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 800; color: #0A0A0A;">Dinesh</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold;">Phone / WhatsApp:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 800;"><a href="tel:+919876543210" style="color: #0A0A0A;">+91 98765 43210</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold;">Client Gmail:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 700;"><a href="mailto:dinesh.mahi.dev@gmail.com" style="color: #0066FF;">dinesh.mahi.dev@gmail.com</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold;">Project Location:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #27272A;">Erode, Tamil Nadu</td>
        </tr>
      </table>

      <h3 style="font-size: 14px; text-transform: uppercase; color: #71717A; margin: 0 0 10px;">Client Customization &amp; Selected Answers</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background: #FFFFFF; border: 1.5px solid #0A0A0A; border-radius: 10px;">
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B; width: 40%;">Target App Stores:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 700; color: #0A0A0A;">Both Android &amp; iOS (Unified Expo SDK)</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Current Project Stage:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 700; color: #0A0A0A;">Concept Stage + Figma UI Wireframes Ready</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Backend Requirement:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 700; color: #0A0A0A;">Laravel Cloud REST APIs &amp; Sanctum Auth</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Desired Timeline:</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 700; color: #0A0A0A;">Within 4 - 6 Weeks MVP Launch</td>
        </tr>
      </table>

      <div style="background: #F4F4F5; padding: 14px; border-radius: 10px; font-size: 12px; color: #52525B; text-align: center; border: 1px solid #E4E4E7;">
        💡 <strong>Direct Reply:</strong> Clicking 'Reply' in Gmail will reply directly to <strong>dinesh.mahi.dev@gmail.com</strong>.
      </div>
    </div>
  `;

  try {
    const res = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'msinfotecherode@gmail.com',
      reply_to: 'dinesh.mahi.dev@gmail.com',
      subject: `📱 New Mobile App Booking: React Native & Expo - Dinesh (+91 98765 43210)`,
      html: htmlContent,
    });

    console.log('SEND_SUCCESS:', JSON.stringify(res));
  } catch (err) {
    console.error('SEND_ERROR:', err);
  }
}

run();

