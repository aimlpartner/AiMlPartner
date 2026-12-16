import { formatCurrencyValue } from '../lib/currencies.js';
import {
  renderEnterpriseEmail,
  renderGreeting,
  renderCalloutBox,
  renderCtaRow,
  escapeHtml,
} from './emailLayout.js';

const FONT_STACK = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/**
 * Client-facing AI Operational Diagnostic Audit report email (Light Stationery Edition).
 */
export function clientReportEmail({ name, company, analysisResult, currencyCode, websiteUrl }) {
  const departments = Array.isArray(analysisResult?.departments) ? analysisResult.departments : [];
  const roiFormatted = formatCurrencyValue(analysisResult.annualReclaimedROI, currencyCode);

  const kpiScorecardHtml = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid #DFE7E3; border-radius: 10px; overflow: hidden;">
      <tr>
        <td class="stack-col" style="width: 50%; padding: 20px 20px; vertical-align: top;">
          <div style="font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #6B7974; margin: 0 0 8px 0;">
            AI Readiness Score
          </div>
          <div style="font-family: ${FONT_STACK}; font-size: 32px; line-height: 1.1; font-weight: 600; color: #0F1513;">
            ${escapeHtml(analysisResult.readinessScore)}<span style="font-size: 17px; font-weight: 400; color: #7D8A85;">/100</span>
          </div>
          <div style="margin-top: 10px;">
            <span style="display: inline-block; padding: 4px 10px; background-color: transparent; border: 1px solid #C6DDD3; border-radius: 5px; font-family: ${FONT_STACK}; font-size: 11px; font-weight: 600; color: #175942;">
              ${escapeHtml(analysisResult.readinessTier)} Tier
            </span>
          </div>
        </td>
        <td class="stack-col stack-col-spacer" style="width: 50%; padding: 20px 20px; border-left: 1px solid #DFE7E3; vertical-align: top;">
          <div style="font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #6B7974; margin: 0 0 8px 0;">
            Projected Annual ROI
          </div>
          <div style="font-family: ${FONT_STACK}; font-size: 30px; line-height: 1.1; font-weight: 600; color: #175942;">
            ${escapeHtml(roiFormatted)}
          </div>
          <div style="margin-top: 10px; font-family: ${FONT_STACK}; font-size: 12.5px; color: #56645F;">
            ~${escapeHtml(analysisResult.reclaimedTimeHours)} hours reclaimed / week
          </div>
        </td>
      </tr>
    </table>
  `;

  const departmentsTableHtml = departments.length
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid #DFE7E3; border-radius: 10px; overflow: hidden;">
        <tr>
          <td colspan="2" style="padding: 12px 18px; background-color: transparent; border-bottom: 1px solid #DFE7E3; font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #175942;">
            Audited Focus Areas
          </td>
        </tr>
        ${departments
          .map(
            (dept, idx) => `
          <tr>
            <td class="detail-label" style="width: 34%; padding: 13px 18px; ${idx === 0 ? '' : 'border-top: 1px solid #E6ECE9;'} font-family: ${FONT_STACK}; font-size: 13.5px; line-height: 1.45; font-weight: 600; color: #0F1513; vertical-align: top;">
              ${escapeHtml(dept.name)}
            </td>
            <td class="detail-value" style="width: 66%; padding: 13px 18px; ${idx === 0 ? '' : 'border-top: 1px solid #E6ECE9;'} font-family: ${FONT_STACK}; font-size: 13.5px; line-height: 1.55; color: #4E5B56; vertical-align: top;">
              ${escapeHtml(dept.friction)}
            </td>
          </tr>
        `
          )
          .join('')}
      </table>
    `
    : '';

  const dashboardHref = `${(websiteUrl || 'https://aimlpartner.com').replace(/\/$/, '')}/analyzer`;

  const bodyHtml = [
    renderGreeting(
      name,
      `Your AI Operational Diagnostic Report for <strong style="color: #111715;">${escapeHtml(company || 'your business')}</strong> is complete and attached as a formatted PDF.`
    ),

    kpiScorecardHtml,

    analysisResult?.executiveDiagnosis
      ? renderCalloutBox({
          label: 'Executive Diagnosis',
          body: analysisResult.executiveDiagnosis,
          accent: true,
        })
      : '',

    departmentsTableHtml,

    renderCtaRow({
      primaryLabel: 'Open Interactive Analyzer',
      primaryHref: dashboardHref,
      secondaryLabel: 'Book $500 AI Opportunity Audit',
      secondaryHref: 'https://aimlpartner.com/ai-opportunity-audit',
    }),
  ].join('');

  return renderEnterpriseEmail({
    preheader: `Readiness Score ${analysisResult.readinessScore}/100 · Projected ROI ${roiFormatted}. Full PDF attached.`,
    statusBadge: 'AUDIT REPORT READY',
    eyebrow: 'AI Operational Diagnostic',
    title: `${company || analysisResult.businessName || 'Your Business'} Diagnostic Summary`,
    subtitle: 'Full downloadable PDF report attached.',
    bodyHtml,
    variant: 'client',
  });
}
