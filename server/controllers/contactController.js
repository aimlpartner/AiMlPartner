import { sendEmails, FROM_EMAIL, TO_EMAIL } from '../lib/mailer.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * POST /api/contact
 *
 * Handles general project inquiries from /contact and sends confirmation
 * and admin notification emails via the configured mailer.
 */
export async function contactInquiryHandler(req, res) {
  const {
    fullName,
    email,
    company,
    website,
    role,
    serviceNeed,
    budget,
    timeline,
    requirements,
  } = req.body || {};

  if (!fullName || !String(fullName).trim() || !email || !String(email).trim() || !serviceNeed) {
    return res.status(400).json({
      error: 'Please provide your full name, business email, and what you need help with.',
    });
  }

  try {
    const safeName = escapeHtml(String(fullName).trim());
    const safeEmail = escapeHtml(String(email).trim());
    const safeCompany = escapeHtml(String(company || 'Not specified').trim());
    const safeWebsite = escapeHtml(String(website || 'Not provided').trim());
    const safeRole = escapeHtml(String(role || 'Not specified').trim());
    const safeService = escapeHtml(Array.isArray(serviceNeed) ? serviceNeed.join(', ') : String(serviceNeed));
    const safeBudget = escapeHtml(String(budget || 'Not specified').trim());
    const safeTimeline = escapeHtml(String(timeline || 'Not specified').trim());
    const safeRequirements = escapeHtml(String(requirements || 'No additional notes provided.').trim()).replace(/\n/g, '<br/>');

    const clientMailOptions = {
      from: `"AIML Partner" <${FROM_EMAIL}>`,
      replyTo: 'info@aimlpartner.com',
      to: String(email).trim(),
      subject: 'We received your project inquiry — AIML Partner',
      html: `
        <div style="font-family: 'DM Sans', Arial, sans-serif; background:#0D0F12; color:#F2F4F3; padding:32px; border-radius:12px;">
          <h2 style="margin:0 0 12px; color:#6EC1A5;">Thank you, ${safeName}.</h2>
          <p style="margin:0 0 16px; color:#D7DDD9; line-height:1.6;">
            We received your project inquiry for <strong>${safeCompany}</strong> regarding <strong>${safeService}</strong>.
          </p>
          <p style="margin:0 0 16px; color:#9BA3A0; line-height:1.6;">
            Our team will review your note and reply within one business day with practical next steps. If you prefer to pick a time immediately, reply to this email or write to <a href="mailto:info@aimlpartner.com" style="color:#6EC1A5;">info@aimlpartner.com</a>.
          </p>
          <p style="margin:24px 0 0; font-size:12px; color:#6C7572;">
            AIML Partner · Practical AI. Real Business Outcomes. · Serving NYC, New Jersey &amp; the United States
          </p>
        </div>
      `,
    };

    const adminMailOptions = {
      from: `"AIML Partner Inquiries" <${FROM_EMAIL}>`,
      replyTo: String(email).trim(),
      to: TO_EMAIL,
      subject: `[Project Inquiry] ${safeCompany} (${safeName}) — ${safeService}`,
      html: `
        <div style="font-family: Arial, sans-serif; color:#111; line-height:1.6;">
          <h2>New Project Inquiry</h2>
          <table style="border-collapse:collapse; width:100%; max-width:640px;">
            <tr><td style="padding:6px 0; font-weight:bold;">Name:</td><td>${safeName}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Email:</td><td>${safeEmail}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Company:</td><td>${safeCompany}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Website:</td><td>${safeWebsite}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Role:</td><td>${safeRole}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Service Need:</td><td>${safeService}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Budget:</td><td>${safeBudget}</td></tr>
            <tr><td style="padding:6px 0; font-weight:bold;">Timeline:</td><td>${safeTimeline}</td></tr>
          </table>
          <h3 style="margin-top:20px;">Requirements</h3>
          <p style="background:#f5f5f5; padding:12px; border-radius:8px;">${safeRequirements}</p>
        </div>
      `,
    };

    const result = await sendEmails(clientMailOptions, adminMailOptions, '[Contact Inquiry]');
    return res.status(200).json({ ...result, received: true });
  } catch (err) {
    console.error('[Contact Inquiry] Exception:', err);
    return res.status(500).json({ error: 'Failed to submit inquiry: ' + err.message });
  }
}
