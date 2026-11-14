import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { Resend } from 'resend'

function resendApiPlugin() {
  return {
    name: 'resend-api-server',
    configureServer(server) {
      server.middlewares.use('/api/send-booking', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        let body = ''
        req.on('data', chunk => { body += chunk })
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')
            const env = loadEnv('development', process.cwd(), '')
            const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY

            if (!apiKey) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'RESEND_API_KEY is not configured in .env' }))
              return
            }

            const resend = new Resend(apiKey)
            const { serviceName, answers, customerName, phone, email, notes, bookingId } = data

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
              : ''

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
            `

            const result = await resend.emails.send({
              from: 'onboarding@resend.dev',
              to: 'msinfotecherode@gmail.com',
              reply_to: email,
              subject: `⚡ New Booking: ${serviceName} - ${customerName} (${phone})`,
              html: htmlContent,
            })

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true, emailId: result.data?.id }))
          } catch (err) {
            console.error('API Error sending email:', err)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }))
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), resendApiPlugin()],
})
