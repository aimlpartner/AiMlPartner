import { sendEmails, FROM_EMAIL, TO_EMAIL } from '../lib/mailer.js';
import { FOUNDER_EMAIL } from '../config/env.js';
import { clientContactEmail } from '../templates/clientContactEmail.js';
import { adminContactEmail } from '../templates/adminContactEmail.js';

/**
 * POST /api/contact
 *
 * Handles general project inquiries from /contact and sends confirmation
 * and admin notification emails via the configured mailer (Resend / SMTP).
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
    const cleanName = String(fullName).trim();
    const cleanEmail = String(email).trim();
    const cleanCompany = String(company || '').trim();
    const cleanWebsite = String(website || '').trim();
    const cleanRole = String(role || '').trim();
    const cleanService = Array.isArray(serviceNeed) ? serviceNeed.join(', ') : String(serviceNeed).trim();
    const cleanBudget = String(budget || '').trim();
    const cleanTimeline = String(timeline || '').trim();
    const cleanRequirements = String(requirements || '').trim();

    const clientMailOptions = {
      from: `"AIML Partner" <${FROM_EMAIL}>`,
      replyTo: FOUNDER_EMAIL,
      to: cleanEmail,
      subject: 'We received your project inquiry — AIML Partner',
      html: clientContactEmail({
        fullName: cleanName,
        company: cleanCompany,
        website: cleanWebsite,
        role: cleanRole,
        serviceNeed: cleanService,
        budget: cleanBudget,
        timeline: cleanTimeline,
        requirements: cleanRequirements,
      }),
    };

    const adminMailOptions = {
      from: `"AIML Partner Inquiries" <${FROM_EMAIL}>`,
      replyTo: cleanEmail,
      to: TO_EMAIL,
      subject: `[Project Inquiry] ${cleanCompany || cleanName} — ${cleanService}`,
      html: adminContactEmail({
        fullName: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        website: cleanWebsite,
        role: cleanRole,
        serviceNeed: cleanService,
        budget: cleanBudget,
        timeline: cleanTimeline,
        requirements: cleanRequirements,
      }),
    };

    const result = await sendEmails(clientMailOptions, adminMailOptions, '[Contact Inquiry]');
    return res.status(200).json({ ...result, received: true });
  } catch (err) {
    console.error('[Contact Inquiry] Exception:', err);
    return res.status(500).json({ error: 'Failed to submit inquiry: ' + err.message });
  }
}
