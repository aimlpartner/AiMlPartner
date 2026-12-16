import {
  renderEnterpriseEmail,
  renderGreeting,
  renderDetailTable,
  renderCalloutBox,
  renderStepList,
  renderCtaRow,
  escapeHtml,
} from './emailLayout.js';

/**
 * Client-facing confirmation email when a project inquiry is submitted via /contact.
 */
export function clientContactEmail({
  fullName,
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
    : serviceNeed || 'AI & Technology Implementation';

  const companyLabel = company ? escapeHtml(company) : 'your business';

  const bodyHtml = [
    renderGreeting(
      fullName,
      `We&rsquo;ve received your project inquiry for <strong style="color: #111715;">${companyLabel}</strong> regarding <strong style="color: #175942;">${escapeHtml(serviceSummary)}</strong>. Our team is reviewing your scope and will follow up within one business day.`
    ),

    renderDetailTable('Inquiry Summary', [
      { label: 'Company', value: company || 'Not provided' },
      { label: 'Service Focus', value: serviceSummary, accent: true },
      { label: 'Estimated Budget', value: budget || 'To be discussed' },
      { label: 'Target Timeline', value: timeline || 'Flexible' },
      { label: 'Role', value: role || undefined },
      { label: 'Website', value: website || undefined },
    ]),

    requirements
      ? renderCalloutBox({
          label: 'Your Submitted Notes',
          body: requirements,
          preformatted: true,
        })
      : '',

    renderStepList('What Happens Next', [
      {
        title: 'Workflow & Scope Review',
        detail: 'We review your current tools, bottlenecks, and desired outcome before our first conversation.',
      },
      {
        title: 'Practical Recommendation',
        detail: 'You receive clear scope, timeline, and fixed-price options—or a recommendation to start with our $500 AI Opportunity Audit.',
      },
      {
        title: 'Direct Follow-Up',
        detail: 'Need to move faster or share extra context? Reply directly to this email and it reaches Deepak directly.',
      },
    ]),

    renderCtaRow({
      primaryLabel: 'Book a 30-Min Strategy Call',
      primaryHref: 'https://aimlpartner.com/contact#intake',
      secondaryLabel: 'Explore $500 AI Audit',
      secondaryHref: 'https://aimlpartner.com/ai-opportunity-audit',
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `We received your inquiry for ${company || 'your business'} and will reply within 1 business day.`,
    statusBadge: 'INQUIRY RECEIVED',
    eyebrow: 'Project Inquiry Confirmation',
    title: 'Your inquiry is with our team.',
    subtitle: 'Fixed-scope clarity before we recommend any technology.',
    bodyHtml,
    variant: 'client',
  });
}
