import {
  renderEnterpriseEmail,
  renderDetailTable,
  renderCalloutBox,
  renderCtaRow,
} from './emailLayout.js';

/**
 * Admin-facing notification email when a consultation call is booked.
 */
export function adminBookCallEmail({
  name,
  email,
  company,
  scope,
  details,
  selectedDate,
  selectedTime,
  meetLink,
  source,
}) {
  const bodyHtml = [
    renderDetailTable('Schedule Details', [
      { label: 'Date', value: selectedDate, accent: true },
      { label: 'Time Slot', value: selectedTime, accent: true },
      { label: 'Focus Scope', value: scope || 'General Strategy' },
      { label: 'Source', value: source || 'Website' },
      { label: 'Google Meet', value: meetLink, href: meetLink },
    ]),

    renderDetailTable('Client Profile', [
      { label: 'Lead Name', value: name || 'Anonymous' },
      { label: 'Business Email', value: email, href: `mailto:${email}` },
      { label: 'Company', value: company || 'Not provided' },
    ]),

    details
      ? renderCalloutBox({
          label: 'Submitted Context',
          body: details,
          accent: true,
          preformatted: true,
        })
      : '',

    renderCtaRow({
      primaryLabel: 'Open Google Meet',
      primaryHref: meetLink,
      secondaryLabel: `Reply to ${name || 'Lead'}`,
      secondaryHref: `mailto:${email}`,
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Call booked by ${company || name || email} for ${selectedDate} at ${selectedTime}.`,
    statusBadge: 'CALL BOOKED',
    eyebrow: 'Calendar Booking Alert',
    title: `${name || 'A client'} booked a 30-min call.`,
    subtitle: `${selectedDate} at ${selectedTime} · ${company || email}`,
    bodyHtml,
    variant: 'admin',
    sourceLabel: 'AIML Partner Scheduler',
  });
}
