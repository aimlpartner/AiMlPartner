import {
  renderEnterpriseEmail,
  renderGreeting,
  renderDetailTable,
  renderCalloutBox,
  renderCtaRow,
  renderCodeBlock,
  escapeHtml,
} from './emailLayout.js';

/**
 * Client-facing "Custom Agent Demo Booked" confirmation email.
 */
export function clientBuildEmail({
  name,
  departmentName,
  selectedDate,
  selectedTime,
  meetLink,
  systemPromptText,
}) {
  const bodyHtml = [
    renderGreeting(
      name,
      `Thank you for requesting a custom AI agent build for your <strong style="color: #175942;">${escapeHtml(departmentName)}</strong> workflow. Our engineering team is preparing a working prototype matching your answers below.`
    ),

    renderDetailTable('Live Demo Schedule', [
      { label: 'Department Focus', value: departmentName, accent: true },
      { label: 'Date', value: selectedDate || 'To be scheduled', accent: true },
      { label: 'Time Slot', value: selectedTime || 'To be scheduled' },
      { label: 'Meeting Room', value: 'Google Meet Link', href: meetLink },
    ]),

    renderCtaRow({
      primaryLabel: 'Join Live Demo Meet',
      primaryHref: meetLink,
      secondaryLabel: 'Explore AI Automation',
      secondaryHref: 'https://aimlpartner.com/services/ai-automation',
    }),

    renderCalloutBox({
      label: 'Calendar Invite Attached',
      body: 'A calendar invite (.ics) is attached so your scheduled walkthrough and Google Meet link stay pinned on your calendar.',
      accent: true,
    }),

    renderCodeBlock(
      'Google AI Studio System Prompt Blueprint',
      'Copy and paste these system instructions into Google AI Studio to test the agent sandbox right away.',
      systemPromptText
    ),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Your custom ${departmentName} AI agent demo & system prompt blueprint are ready.`,
    statusBadge: 'BLUEPRINT CONFIRMED',
    eyebrow: 'Custom Agent Prototype',
    title: 'Your custom agent demo is booked.',
    subtitle: `${departmentName} · ${selectedDate || 'Scheduled Session'}`,
    bodyHtml,
    variant: 'client',
  });
}
