import {
  renderEnterpriseEmail,
  renderGreeting,
  renderDetailTable,
  renderCalloutBox,
  renderStepList,
  renderCtaRow,
} from './emailLayout.js';

/**
 * Client-facing 1-on-1 strategy session booking confirmation email.
 */
export function clientBookCallEmail({ name, selectedDate, selectedTime, scope, meetLink }) {
  const bodyHtml = [
    renderGreeting(
      name,
      `Your 30-minute strategy session with AIML Partner is confirmed. We&rsquo;ve reserved your time and attached a calendar invitation so it locks onto your schedule.`
    ),

    renderDetailTable('Session Confirmation', [
      { label: 'Date', value: selectedDate, accent: true },
      { label: 'Time Slot', value: selectedTime, accent: true },
      { label: 'Duration', value: '30 Minutes' },
      { label: 'Focus Area', value: scope || undefined },
      { label: 'Meeting Room', value: 'Google Meet Link', href: meetLink },
    ]),

    renderCtaRow({
      primaryLabel: 'Join Google Meet',
      primaryHref: meetLink,
      secondaryLabel: 'Review Pricing & Scopes',
      secondaryHref: 'https://aimlpartner.com/pricing',
    }),

    renderCalloutBox({
      label: 'Calendar Invite Included',
      body: 'An .ics calendar invitation is attached to this email. Accept it to add the Google Meet link and reminder directly to Google Calendar, Outlook, or Apple Calendar.',
      accent: true,
    }),

    renderStepList('Session Agenda', [
      {
        title: 'Map Current Friction',
        detail: 'Walk through the manual handoffs, tools, or growth bottlenecks taking up team hours today.',
      },
      {
        title: 'Identify High-ROI Wins',
        detail: 'Pinpoint practical automations, web/product upgrades, or AI assistants worth implementing first.',
      },
      {
        title: 'Agree on Clear Next Steps',
        detail: 'Leave with realistic timeline expectations, fixed-scope options, and zero obligation.',
      },
    ]),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Confirmed for ${selectedDate} at ${selectedTime}. Calendar invite & Google Meet link inside.`,
    statusBadge: 'SESSION CONFIRMED',
    eyebrow: '1-on-1 Strategy Session',
    title: 'Your consultation is confirmed.',
    subtitle: `${selectedDate} · ${selectedTime}`,
    bodyHtml,
    variant: 'client',
  });
}
