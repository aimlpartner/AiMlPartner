import {
  renderEnterpriseEmail,
  renderDetailTable,
  renderCodeBlock,
  renderCtaRow,
  escapeHtml,
} from './emailLayout.js';

const FONT_STACK = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/**
 * Admin-facing notification email with custom agent requirements and generated system prompt.
 */
export function adminBuildEmail({
  name,
  email,
  company,
  departmentName,
  answers = [],
  analysisResult,
  selectedDate,
  selectedTime,
  meetLink,
  systemPromptText,
}) {
  const answersHtml = answers.length
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid #DFE7E3; border-radius: 10px; overflow: hidden;">
        <tr>
          <td style="padding: 12px 18px; background-color: transparent; border-bottom: 1px solid #DFE7E3; font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #175942;">
            Clarified Requirements (Q&amp;A)
          </td>
        </tr>
        ${answers
          .map(
            (a, i) => `
          <tr>
            <td style="padding: 13px 18px; ${i === 0 ? '' : 'border-top: 1px solid #E6ECE9;'} font-family: ${FONT_STACK};">
              <div style="font-size: 13px; line-height: 1.45; font-weight: 600; color: #0F1513;">
                Q${i + 1}: ${escapeHtml(a.question)}
              </div>
              <div style="margin-top: 5px; font-size: 13.5px; line-height: 1.55; color: #4E5B56;">
                ${escapeHtml(a.answer)}
              </div>
            </td>
          </tr>
        `
          )
          .join('')}
      </table>
    `
    : '';

  const bodyHtml = [
    renderDetailTable('Live Demo Schedule', [
      { label: 'Department', value: departmentName, accent: true },
      { label: 'Date', value: selectedDate || 'Not specified', accent: true },
      { label: 'Time Slot', value: selectedTime || 'Not specified' },
      { label: 'Google Meet', value: meetLink, href: meetLink },
    ]),

    renderDetailTable('Client Profile', [
      { label: 'Lead Name', value: name || 'Not provided' },
      { label: 'Business Email', value: email, href: `mailto:${email}` },
      { label: 'Company', value: company || 'Not provided' },
      { label: 'Sector', value: analysisResult?.sector || 'Services' },
    ]),

    answersHtml,

    renderCodeBlock(
      'Generated Google AI Studio System Prompt',
      'Copy into Google AI Studio system instructions to spin up this prototype before the call.',
      systemPromptText
    ),

    renderCtaRow({
      primaryLabel: 'Open Google Meet',
      primaryHref: meetLink,
      secondaryLabel: `Reply to ${name || 'Lead'}`,
      secondaryHref: `mailto:${email}`,
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Custom ${departmentName} agent demo booked by ${name} (${company}).`,
    statusBadge: 'BUILD REQUEST',
    eyebrow: 'Custom Agent Prototype Alert',
    title: `${company || name} requested a ${departmentName} agent.`,
    subtitle: `${selectedDate || 'Unscheduled'} · ${selectedTime || ''}`,
    bodyHtml,
    variant: 'admin',
    sourceLabel: 'AIML Partner Agent Studio',
  });
}
