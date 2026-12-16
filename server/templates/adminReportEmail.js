import { formatCurrencyValue } from '../lib/currencies.js';
import {
  renderEnterpriseEmail,
  renderDetailTable,
  renderCalloutBox,
  renderCtaRow,
} from './emailLayout.js';

/**
 * Admin-facing notification email when a user completes the AI Analyzer & unlocks their report.
 */
export function adminReportEmail({ name, email, company, analysisResult, currencyCode }) {
  const roiFormatted = formatCurrencyValue(analysisResult.annualReclaimedROI, currencyCode);

  const bodyHtml = [
    renderDetailTable('Analyzer Lead Summary', [
      { label: 'Full Name', value: name || 'Not provided' },
      { label: 'Business Email', value: email, href: `mailto:${email}` },
      { label: 'Company', value: company || analysisResult?.businessName || 'Not provided' },
      { label: 'Sector', value: analysisResult?.sector || 'General' },
      {
        label: 'Readiness Score',
        value: `${analysisResult.readinessScore}/100 (${analysisResult.readinessTier})`,
        accent: true,
      },
      { label: 'Projected ROI', value: roiFormatted, accent: true },
      { label: 'Weekly Hours Drag', value: `${analysisResult.internalDragHours} hrs/week` },
    ]),

    analysisResult?.executiveDiagnosis
      ? renderCalloutBox({
          label: 'Generated Executive Diagnosis',
          body: analysisResult.executiveDiagnosis,
        })
      : '',

    renderCtaRow({
      primaryLabel: `Reply to ${name || 'Lead'}`,
      primaryHref: `mailto:${email}?subject=${encodeURIComponent(`Your AI Operational Diagnostic for ${company || analysisResult?.businessName || ''}`.trim())}`,
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Analyzer lead: ${company || name} scored ${analysisResult.readinessScore}/100 (${roiFormatted} ROI).`,
    statusBadge: 'ANALYZER LEAD',
    eyebrow: 'Diagnostic Funnel Alert',
    title: `${company || name || 'A business'} unlocked their diagnostic report.`,
    subtitle: `Readiness: ${analysisResult.readinessScore}/100 · Projected ROI: ${roiFormatted}`,
    bodyHtml,
    variant: 'admin',
    sourceLabel: 'AIML Partner AI Analyzer',
  });
}
