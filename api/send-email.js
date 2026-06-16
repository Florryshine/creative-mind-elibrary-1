export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { email, name, categoryName, driveLink } = req.body

  if (!email || !name || !categoryName || !driveLink) {
    return res.status(400).json({ error: 'Missing fields' })
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0d0d1a;font-family:Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:40px 20px;">
    <div style="background:#1a1a2e;border-radius:16px;overflow:hidden;border:1px solid #2a2a4a;">
      <!-- Header -->
      <div style="background:linear-gradient(135deg,#1a1a2e,#0f1128);padding:32px;text-align:center;border-bottom:1px solid #2a2a4a;">
        <div style="display:inline-block;background:#f9c74f;border-radius:10px;padding:10px 16px;margin-bottom:16px;">
          <span style="font-size:20px;font-weight:700;color:#0d0d1a;">📚 Creative Mind E-Library</span>
        </div>
        <h1 style="color:#fff;font-size:22px;margin:0 0 8px;">Payment Confirmed! 🎉</h1>
        <p style="color:#9999bb;margin:0;font-size:14px;">Your access has been unlocked</p>
      </div>

      <!-- Body -->
      <div style="padding:32px;">
        <p style="color:#e8e8f0;font-size:16px;margin:0 0 20px;">Hi <strong>${name}</strong>,</p>
        <p style="color:#9999bb;font-size:14px;line-height:1.6;margin:0 0 24px;">
          Thank you for your purchase! You now have full access to:
        </p>

        <div style="background:#0d0d1a;border:1px solid #2a2a4a;border-radius:10px;padding:20px;margin-bottom:24px;text-align:center;">
          <div style="font-size:28px;margin-bottom:8px;">📖</div>
          <div style="color:#f9c74f;font-size:18px;font-weight:700;margin-bottom:4px;">${categoryName}</div>
          <div style="color:#9999bb;font-size:13px;">All books included</div>
        </div>

        <div style="background:#0a0a18;border:1px solid #2a2a4a;border-radius:10px;padding:20px;margin-bottom:24px;">
          <div style="font-size:11px;font-weight:700;color:#f9c74f;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;">Your Google Drive Access Link</div>
          <div style="background:#1a1a2e;border-radius:6px;padding:10px 14px;font-size:12px;color:#9999bb;word-break:break-all;margin-bottom:14px;">${driveLink}</div>
          <a href="${driveLink}" style="display:block;background:#f9c74f;color:#0d0d1a;text-decoration:none;text-align:center;padding:13px;border-radius:8px;font-weight:700;font-size:15px;">
            📂 Open Google Drive Folder
          </a>
        </div>

        <div style="background:rgba(249,199,79,0.08);border:1px solid rgba(249,199,79,0.2);border-radius:8px;padding:14px;font-size:13px;color:#9999bb;">
          💡 <strong style="color:#f9c74f;">Tip:</strong> Bookmark the link above for easy access. You can download any book directly from Google Drive.
        </div>
      </div>

      <!-- Footer -->
      <div style="padding:20px 32px;border-top:1px solid #2a2a4a;text-align:center;">
        <p style="color:#555577;font-size:12px;margin:0;">© ${new Date().getFullYear()} Creative Mind E-Library · All rights reserved</p>
      </div>
    </div>
  </div>
</body>
</html>
`

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Creative Mind E-Library <noreply@yourdomain.com>',
        to: [email],
        subject: `✅ Your Access to "${categoryName}" is Ready!`,
        html,
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      return res.status(500).json({ error: err })
    }

    return res.status(200).json({ success: true })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}
