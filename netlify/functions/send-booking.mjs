import { Resend } from 'resend';

export default async (req, context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'RESEND_API_KEY is not configured in Netlify environment variables' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const resend = new Resend(apiKey);
    const { serviceName, answers, customerName, phone, email, notes, bookingId } = body;

    const answerRows = answers
      ? Object.entries(answers)
          .map(
            ([q, a]) => `
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B; width: 38%;">${q}</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: 600; color: #0A0A0A;">${a}</td>
          </tr>`
          )
          .join('')
      : '';

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 2px solid #0A0A0A; border-radius: 16px; background: #FFFFFF;">
        <div style="background: #FFD200; padding: 18px 22px; border-radius: 12px; border: 2px solid #0A0A0A; margin-bottom: 22px;">
          <span style="display: inline-block; background: #0A0A0A; color: #FFFFFF; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">New Service Booking • ID: #${bookingId || 'MS-' + Date.now().toString().slice(-6)}</span>
          <h2 style="margin: 0; color: #0A0A0A; font-size: 22px; font-weight: 900;">${serviceName}</h2>
          <p style="margin: 6px 0 0; color: #0A0A0A; font-size: 13px; font-weight: 700;">MS INFOTECH Doorstep &amp; Tech Solutions</p>
        </div>

        <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #71717A; margin: 0 0 10px;">Customer Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; background: #FAFAFA; border: 1.5px solid #0A0A0A; border-radius: 10px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B; width: 38%;">Customer Name:</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: 800; color: #0A0A0A;">${customerName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Phone / Mobile:</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: 800;"><a href="tel:${phone}" style="color: #0A0A0A; text-decoration: underline;">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Gmail / Email:</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: 700;"><a href="mailto:${email}" style="color: #0066FF;">${email}</a></td>
          </tr>
          ${notes ? `
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; font-weight: bold; color: #52525B;">Location / Notes:</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #E4E4E7; color: #27272A;">${notes}</td>
          </tr>` : ''}
        </table>

        <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #71717A; margin: 0 0 10px;">Service Customization &amp; Answers</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background: #FFFFFF; border: 1.5px solid #0A0A0A; border-radius: 10px; overflow: hidden;">
          ${answerRows}
        </table>

        <div style="background: #F4F4F5; padding: 14px; border-radius: 10px; font-size: 12px; color: #52525B; text-align: center; border: 1px solid #E4E4E7;">
          <strong>MS INFOTECH</strong> • Thandam Palayam, Sivagiri, Erode - 638109, Tamil Nadu • <strong>+91 63791 38533</strong>
        </div>
      </div>
    `;

    const result = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'msinfotecherode@gmail.com',
      reply_to: email,
      subject: `⚡ New Booking: ${serviceName} - ${customerName} (${phone})`,
      html: htmlContent,
    });

    return new Response(JSON.stringify({ success: true, emailId: result.data?.id }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

