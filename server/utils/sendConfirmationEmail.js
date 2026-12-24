/**
 * Sends a confirmation email via Brevo's HTTPS API (works on Render free tier).
 * Gracefully skips if BREVO_API_KEY is not configured.
 */
export const sendConfirmationEmail = async ({ name, email }) => {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.SENDER_EMAIL || 'mayanksingh6787@gmail.com';
  const senderName = process.env.SENDER_NAME || 'Mayank Singh';

  if (!apiKey) {
    console.warn('[Email] BREVO_API_KEY missing; skipping confirmation email.');
    return;
  }

  const htmlContent = `
    <div style="font-family: Inter, Arial, sans-serif; background-color: #FB5724; padding: 32px; color: #11223E;">
      <div style="max-width: 560px; margin: 0 auto; background: #FAF7F2; border: 1px solid #11223E; padding: 32px;">
        <h2 style="margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.04em;">
          Thanks for reaching out, ${name}!
        </h2>
        <p style="margin: 0 0 20px; line-height: 1.6; font-size: 15px;">
          I've received your message and will get back to you soon. In the meantime, feel free to connect with me here:
        </p>
        <p style="margin: 0 0 8px;">
          <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/mayank-singh6787/" style="color: #FB5724;">linkedin.com/in/mayank-singh6787/</a>
        </p>
        <p style="margin: 0 0 8px;">
          <strong>GitHub:</strong> <a href="https://github.com/Mayank6787" style="color: #FB5724;">github.com/Mayank6787</a>
        </p>
        <p style="margin: 0 0 20px;">
          <strong>Portfolio:</strong> <a href="https://portfolio-v1-ten-brown.vercel.app" style="color: #FB5724;">portfolio-v1-ten-brown.vercel.app</a>
        </p>
        <p style="margin: 0; font-size: 14px; color: #11223E;">
          Best,<br />
          <strong>${senderName}</strong><br />
          Software Engineer
        </p>
      </div>
    </div>
  `;

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email, name }],
      subject: `Thanks for connecting, ${name}!`,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Brevo API error (${response.status}): ${errText}`);
  }
};