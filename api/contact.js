/**
 * Contact form endpoint for razlo.digital.
 *
 * Required environment variables (set in Vercel -> Project -> Settings -> Environment Variables):
 *   RESEND_API_KEY       Resend API key with permission to send from the verified domain.
 *   CONTACT_TO_EMAIL     Optional. Defaults to contact@razlo.digital.
 *   CONTACT_FROM_EMAIL   Optional. Defaults to "Razlo Website <website@razlo.digital>".
 *
 * Until RESEND_API_KEY is configured the endpoint returns 503 and the site keeps the
 * WhatsApp / mailto fallbacks visible, so no inquiry is silently lost.
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function singleLine(value, max) {
  return clean(value, max).replace(/[\r\n]+/g, ' ');
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'invalid_json' });
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'invalid_body' });
  }

  // Honeypot: real users never see or fill this field.
  if (clean(body.website, 200)) {
    return res.status(200).json({ ok: true });
  }

  const name = singleLine(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const service = singleLine(body.service, 80);
  const budget = singleLine(body.budget, 80);
  const message = clean(body.message, 5000);
  const locale = clean(body.locale, 10) === 'pt' ? 'pt' : 'en';

  if (name.length < 2) return res.status(400).json({ error: 'invalid_name' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'invalid_email' });
  if (message.length < 10) return res.status(400).json({ error: 'invalid_message' });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'email_not_configured' });
  }

  const to = process.env.CONTACT_TO_EMAIL || 'contact@razlo.digital';
  const from = process.env.CONTACT_FROM_EMAIL || 'Razlo Website <website@razlo.digital>';
  const subject = `New project inquiry — ${name}${service ? ` (${service})` : ''}`;
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Service', service || 'Not specified'],
    ['Budget', budget || 'Not specified'],
    ['Language', locale === 'pt' ? 'Portuguese' : 'English'],
    ['Message', message],
  ];

  const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n');
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#161210;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px">New project inquiry</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px 8px 0;vertical-align:top;font-weight:700;white-space:nowrap">${escapeHtml(
              label
            )}</td>
            <td style="padding:8px 0;vertical-align:top;white-space:pre-wrap">${escapeHtml(value)}</td>
          </tr>`
          )
          .join('')}
      </table>
    </div>
  `;

  let response;
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
  } catch (error) {
    console.error('contact: network error', error);
    return res.status(502).json({ error: 'send_failed' });
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('contact: resend error', response.status, detail.slice(0, 500));
    return res.status(502).json({ error: 'send_failed' });
  }

  return res.status(200).json({ ok: true });
};
