import {
  renderEnterpriseEmail,
  renderDetailTable,
  renderCalloutBox,
  renderCtaRow,
} from './emailLayout.js';

/**
 * Admin-facing briefing email when a project inquiry is submitted via /contact.
 */
export function adminContactEmail({
  fullName,
  email,
  company,
  website,
  role,
  serviceNeed,
  budget,
  timeline,
  requirements,
}) {
  const serviceSummary = Array.isArray(serviceNeed)
    ? serviceNeed.join(', ')
    : serviceNeed || 'Not specified';

  const bodyHtml = [
    renderDetailTable('Lead & Project Scope', [
      { label: 'Full Name', value: fullName || 'Not specified' },
      { label: 'Business Email', value: email, href: `mailto:${email}` },
      { label: 'Company', value: company || 'Not specified' },
      { label: 'Role', value: role || 'Not specified' },
      { label: 'Website', value: website || 'Not provided' },
      { label: 'Service Need', value: serviceSummary, accent: true },
      { label: 'Budget Range', value: budget || 'Not specified', accent: true },
      { label: 'Target Timeline', value: timeline || 'Not specified' },
    ]),

    renderCalloutBox({
      label: 'Client Requirements & Notes',
      body: requirements || 'No additional notes provided.',
      accent: true,
      preformatted: true,
    }),

    renderCtaRow({
      primaryLabel: `Reply to ${fullName || 'Lead'}`,
      primaryHref: `mailto:${email}?subject=${encodeURIComponent(`Re: Your AIML Partner Inquiry — ${company || ''}`.trim())}`,
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `New project inquiry from ${fullName} (${company || email}) — ${serviceSummary}`,
    statusBadge: 'NEW PROJECT INQUIRY',
    eyebrow: 'Inbound Lead Briefing',
    title: `${company || fullName} requested a project scope.`,
    subtitle: `Service focus: ${serviceSummary}`,
    bodyHtml,
    variant: 'admin',
    sourceLabel: 'AIML Partner Contact Desk',
  });
}
