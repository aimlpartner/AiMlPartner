/**
 * Enterprise Transparent-Canvas Email System for AIML Partner
 *
 * Clean transparent background (adapts naturally to the inbox with no boxed
 * off-white fill), crisp desktop framing, full-width responsive mobile layout,
 * and bespoke Nano Banana architectural top/bottom framing (cid:aiml-banner / cid:aiml-footer).
 */

const FONT_STACK = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', 'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', monospace";

/**
 * Safely escapes user-supplied strings before embedding in HTML emails.
 */
export function escapeHtml(value = '') {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Formats multi-line user text cleanly for HTML emails while preserving line breaks.
 */
export function escapeMultiline(value = '') {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

/**
 * Renders the executive greeting + opening paragraph.
 */
export function renderGreeting(name, introHtml) {
  const safeName = escapeHtml(name || 'there');
  return `
    <p style="margin: 0 0 10px 0; font-family: ${FONT_STACK}; font-size: 15.5px; line-height: 1.5; font-weight: 600; color: #0F1513;">
      Hi ${safeName},
    </p>
    <p style="margin: 0 0 24px 0; font-family: ${FONT_STACK}; font-size: 15px; line-height: 1.68; color: #3A4642;">
      ${introHtml}
    </p>
  `;
}

/**
 * Renders a crisp enterprise receipt / specification ledger table.
 * Stacks cleanly on mobile with ZERO split divider between label and value.
 */
export function renderDetailTable(sectionLabel, rows = []) {
  const visibleRows = rows.filter(
    (row) => row && row.value !== undefined && row.value !== null && String(row.value).trim() !== ''
  );
  if (visibleRows.length === 0) return '';

  const rowsHtml = visibleRows
    .map((row, idx) => {
      const borderTop = idx === 0 ? '' : 'border-top: 1px solid #E6ECE9;';
      const renderedValue = row.multiline ? escapeMultiline(row.value) : escapeHtml(row.value);
      const valueColor = row.accent ? '#175942' : '#0F1513';
      const formattedContent = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color: #175942; text-decoration: underline; text-underline-offset: 2px; font-weight: 600; word-break: break-word;">${renderedValue}</a>`
        : renderedValue;

      return `
        <tr>
          <td class="detail-label" style="width: 36%; padding: 13px 18px; ${borderTop} font-family: ${FONT_STACK}; font-size: 11px; line-height: 1.4; font-weight: 600; text-transform: uppercase; letter-spacing: 0.09em; color: #6B7974; vertical-align: top;">
            ${escapeHtml(row.label)}
          </td>
          <td class="detail-value" style="width: 64%; padding: 13px 18px; ${borderTop} font-family: ${FONT_STACK}; font-size: 14px; line-height: 1.5; font-weight: 500; color: ${valueColor}; vertical-align: top; text-align: right; word-break: break-word;">
            ${formattedContent}
          </td>
        </tr>
      `;
    })
    .join('');

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid #DFE7E3; border-radius: 10px; overflow: hidden;">
      ${
        sectionLabel
          ? `
        <tr>
          <td colspan="2" style="padding: 12px 18px; background-color: transparent; border-bottom: 1px solid #DFE7E3; font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #175942;">
            ${escapeHtml(sectionLabel)}
          </td>
        </tr>
      `
          : ''
      }
      ${rowsHtml}
    </table>
  `;
}

/**
 * Renders an editorial callout box with a clean straight left accent rule.
 */
export function renderCalloutBox({ label, title, body, accent = false, preformatted = false }) {
  const border = accent ? '#D3E3DC' : '#DFE7E3';
  const leftRule = accent ? 'border-left: 3px solid #1B5E46;' : 'border-left: 3px solid #C5D4CE;';
  const labelColor = accent ? '#175942' : '#6B7974';
  const renderedBody = preformatted ? escapeMultiline(body) : escapeHtml(body);

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid ${border}; ${leftRule} border-radius: 4px 8px 8px 4px;">
      <tr>
        <td style="padding: 16px 18px;">
          ${
            label
              ? `<div style="margin: 0 0 6px 0; font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.13em; color: ${labelColor};">${escapeHtml(label)}</div>`
              : ''
          }
          ${
            title
              ? `<div style="margin: 0 0 6px 0; font-family: ${FONT_STACK}; font-size: 15px; line-height: 1.4; font-weight: 600; color: #0F1513;">${escapeHtml(title)}</div>`
              : ''
          }
          <div style="margin: 0; font-family: ${FONT_STACK}; font-size: 13.5px; line-height: 1.65; color: #2E3B37;">
            ${renderedBody}
          </div>
        </td>
      </tr>
    </table>
  `;
}

/**
 * Renders numbered 01 / 02 / 03 next-steps timeline rows.
 */
export function renderStepList(sectionLabel, steps = []) {
  if (!steps.length) return '';

  const itemsHtml = steps
    .map((step, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const title = typeof step === 'string' ? step : step.title;
      const detail = typeof step === 'string' ? '' : step.detail;
      const paddingTop = idx === 0 ? '0' : '15px';

      return `
        <tr>
          <td style="width: 38px; padding: ${paddingTop} 12px 0 0; vertical-align: top;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="width: 28px; height: 28px; background-color: transparent; border: 1px solid #C6DDD3; border-radius: 6px; text-align: center; vertical-align: middle; font-family: ${FONT_STACK}; font-size: 11px; font-weight: 600; color: #175942;">
                  ${num}
                </td>
              </tr>
            </table>
          </td>
          <td style="padding: ${paddingTop} 0 0 0; vertical-align: top;">
            <div style="font-family: ${FONT_STACK}; font-size: 14px; line-height: 1.4; font-weight: 600; color: #0F1513;">
              ${escapeHtml(title)}
            </div>
            ${
              detail
                ? `<div style="margin-top: 3px; font-family: ${FONT_STACK}; font-size: 13.5px; line-height: 1.58; color: #56645F;">${escapeHtml(detail)}</div>`
                : ''
            }
          </td>
        </tr>
      `;
    })
    .join('');

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; margin: 4px 0 26px 0;">
      ${
        sectionLabel
          ? `
        <tr>
          <td colspan="2" style="padding: 0 0 14px 0; font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #175942;">
            ${escapeHtml(sectionLabel)}
          </td>
        </tr>
      `
          : ''
      }
      ${itemsHtml}
    </table>
  `;
}

/**
 * Renders an executive deep-forest primary CTA button and optional subtle bordered secondary button.
 */
export function renderCtaRow({ primaryLabel, primaryHref, secondaryLabel, secondaryHref }) {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 6px 0 26px 0;">
      <tr>
        <td class="stack-btn" style="padding: 0 12px 10px 0; vertical-align: middle;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center" style="background-color: #164E3B; border-radius: 8px;">
                <a href="${escapeHtml(primaryHref)}" target="_blank" style="display: inline-block; padding: 13px 26px; font-family: ${FONT_STACK}; font-size: 14px; line-height: 1.2; font-weight: 600; color: #FFFFFF; text-decoration: none; border-radius: 8px; white-space: nowrap;">
                  ${escapeHtml(primaryLabel)} &rarr;
                </a>
              </td>
            </tr>
          </table>
        </td>
        ${
          secondaryLabel && secondaryHref
            ? `
          <td class="stack-btn" style="padding: 0 0 10px 0; vertical-align: middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" style="background-color: transparent; border: 1px solid #C8D4CE; border-radius: 8px;">
                  <a href="${escapeHtml(secondaryHref)}" target="_blank" style="display: inline-block; padding: 12px 22px; font-family: ${FONT_STACK}; font-size: 13.5px; line-height: 1.2; font-weight: 500; color: #1A2420; text-decoration: none; border-radius: 8px; white-space: nowrap;">
                    ${escapeHtml(secondaryLabel)}
                  </a>
                </td>
              </tr>
            </table>
          </td>
        `
            : ''
        }
      </tr>
    </table>
  `;
}

/**
 * Renders a clean monospace container for Google AI Studio prompts.
 */
export function renderCodeBlock(label, description, code) {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 0 0 24px 0; background-color: transparent; border: 1px solid #DFE7E3; border-radius: 10px; overflow: hidden;">
      <tr>
        <td style="padding: 13px 18px; background-color: transparent; border-bottom: 1px solid #DFE7E3;">
          <div style="font-family: ${FONT_STACK}; font-size: 10.5px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #175942;">
            ${escapeHtml(label)}
          </div>
          ${
            description
              ? `<div style="margin-top: 4px; font-family: ${FONT_STACK}; font-size: 12.5px; line-height: 1.5; color: #5C6964;">${escapeHtml(description)}</div>`
              : ''
          }
        </td>
      </tr>
      <tr>
        <td style="padding: 16px 18px; font-family: ${MONO_STACK}; font-size: 12px; line-height: 1.65; color: #1A2420; white-space: pre-wrap; word-break: break-word;">
          ${escapeHtml(code)}
        </td>
      </tr>
    </table>
  `;
}

/**
 * Master transparent-background email shell with crisp desktop framing and
 * edge-to-edge full-width mobile responsiveness.
 */
export function renderEnterpriseEmail({
  preheader = '',
  statusBadge = 'AIML PARTNER',
  eyebrow = 'AIML PARTNER',
  title = '',
  subtitle = '',
  bodyHtml = '',
  variant = 'client',
  sourceLabel = 'AIML Partner Engine',
}) {
  const paddedPreheader = preheader
    ? `${escapeHtml(preheader)}${'&nbsp;&zwnj;'.repeat(45)}`
    : '';

  const footerBlock =
    variant === 'admin'
      ? `
        <tr>
          <td class="px-mobile" style="padding: 16px 36px 8px 36px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top: 1px solid #E6ECE9;">
              <tr>
                <td style="padding-top: 14px; font-family: ${FONT_STACK}; font-size: 12px; line-height: 1.5; color: #6B7974;">
                  Internal Operations Briefing &middot; Generated by ${escapeHtml(sourceLabel)} &middot; Reply directly to reach the lead.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
      : `
        <!-- Personal Founder Sign-off -->
        <tr>
          <td class="px-mobile" style="padding: 4px 36px 24px 36px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top: 1px solid #E6ECE9;">
              <tr>
                <td style="padding-top: 20px; font-family: ${FONT_STACK};">
                  <div style="font-size: 14px; line-height: 1.4; font-weight: 600; color: #0F1513;">
                    Deepak Porwal
                  </div>
                  <div style="margin-top: 2px; font-size: 13px; line-height: 1.4; color: #56645F;">
                    Founder, AIML Partner &middot; <a href="mailto:deepak@aimlpartner.com" style="color: #175942; text-decoration: none; font-weight: 500;">deepak@aimlpartner.com</a>
                  </div>
                  <div style="margin-top: 8px; font-size: 12px; line-height: 1.5; color: #7C8984;">
                    Simply reply to this email anytime &mdash; it goes straight to my inbox.
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Quiet Footer -->
        <tr>
          <td class="px-mobile" style="padding: 0 36px 8px 36px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top: 1px solid #E6ECE9;">
              <tr>
                <td style="padding-top: 18px; font-family: ${FONT_STACK}; font-size: 12.5px; line-height: 1.5; font-weight: 600; color: #1A2420;">
                  AIML Partner
                  <span style="font-weight: 400; color: #6B7974;"> &middot; Practical AI. Real Business Outcomes.</span>
                </td>
              </tr>
              <tr>
                <td style="padding-top: 8px; font-family: ${FONT_STACK}; font-size: 12px; line-height: 1.6; color: #56645F;">
                  <a href="https://aimlpartner.com/services" style="color: #42504B; text-decoration: none;">Services</a>
                  <span style="color: #C4CECA;"> &nbsp;&bull;&nbsp; </span>
                  <a href="https://aimlpartner.com/pricing" style="color: #42504B; text-decoration: none;">Pricing</a>
                  <span style="color: #C4CECA;"> &nbsp;&bull;&nbsp; </span>
                  <a href="https://aimlpartner.com/ai-opportunity-audit" style="color: #42504B; text-decoration: none;">AI Opportunity Audit</a>
                  <span style="color: #C4CECA;"> &nbsp;&bull;&nbsp; </span>
                  <a href="https://aimlpartner.com/privacy-policy" style="color: #42504B; text-decoration: none;">Privacy</a>
                  <span style="color: #C4CECA;"> &nbsp;&bull;&nbsp; </span>
                  <a href="https://aimlpartner.com/terms" style="color: #42504B; text-decoration: none;">Terms</a>
                </td>
              </tr>
              <tr>
                <td style="padding-top: 10px; font-family: ${FONT_STACK}; font-size: 11px; line-height: 1.55; color: #7C8984;">
                  &copy; 2026 AIML Partner. Serving NYC, New Jersey &amp; businesses across the United States.<br />
                  General inquiries: <a href="mailto:info@aimlpartner.com" style="color: #56645F; text-decoration: none;">info@aimlpartner.com</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(title)}</title>
  <!--[if !mso]><!-->
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <!--<![endif]-->
  <style type="text/css">
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: transparent !important;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table, td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
    }
    img {
      border: 0;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important;
    }
    @media only screen and (max-width: 620px) {
      .outer-wrap {
        padding: 0 !important;
      }
      .email-container {
        width: 100% !important;
        max-width: 100% !important;
        border: none !important;
        border-radius: 0 !important;
      }
      .px-mobile {
        padding-left: 12px !important;
        padding-right: 12px !important;
      }
      .hero-title {
        font-size: 22px !important;
        line-height: 1.25 !important;
      }
      .stack-col {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        padding: 18px 16px !important;
        border-left: none !important;
        text-align: left !important;
      }
      .stack-col-spacer {
        border-top: 1px solid #DFE7E3 !important;
        margin-top: 0 !important;
      }
      .stack-btn {
        display: block !important;
        width: 100% !important;
        padding-right: 0 !important;
      }
      .detail-label {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        text-align: left !important;
        padding: 12px 16px 2px 16px !important;
      }
      .detail-value {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        text-align: left !important;
        border-top: none !important;
        padding: 2px 16px 12px 16px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: transparent; color: #0F1513; font-family: ${FONT_STACK};">
  ${
    paddedPreheader
      ? `<div style="display: none; font-size: 1px; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all;">${paddedPreheader}</div>`
      : ''
  }

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: transparent;">
    <tr>
      <td align="center" class="outer-wrap" style="padding: 20px 12px; background-color: transparent;">
        <!--[if mso]>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center">
        <tr><td>
        <![endif]-->
        <table role="presentation" class="email-container" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; background-color: transparent; border: 1px solid #E1EAE5; border-radius: 12px; overflow: hidden;">
          <!-- Top Architectural Banner (Official Logo + Frosted Glass Frame) -->
          <tr>
            <td style="padding: 0; margin: 0; background-color: transparent; line-height: 0; font-size: 0;">
              <a href="https://aimlpartner.com" target="_blank" style="text-decoration: none; display: block;">
                <img src="cid:aiml-banner" alt="AIML Partner" width="600" style="display: block; width: 100%; max-width: 600px; height: auto; border: 0;" />
              </a>
            </td>
          </tr>

          <!-- Editorial Meta + Title Header -->
          <tr>
            <td class="px-mobile" style="padding: 18px 36px 20px 36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 12px 0;">
                <tr>
                  <td align="left" style="vertical-align: middle; font-family: ${FONT_STACK}; font-size: 11px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: 0.13em; color: #6B7974;">
                    ${escapeHtml(eyebrow)}
                  </td>
                  <td align="right" style="vertical-align: middle;">
                    <span style="display: inline-block; padding: 4px 10px; background-color: transparent; border: 1px solid #C6DDD3; border-radius: 5px; font-family: ${FONT_STACK}; font-size: 10px; line-height: 1.2; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #175942; white-space: nowrap;">
                      ${escapeHtml(statusBadge)}
                    </span>
                  </td>
                </tr>
              </table>

              <h1 class="hero-title" style="margin: 0; font-family: ${FONT_STACK}; font-size: 25px; line-height: 1.24; font-weight: 600; letter-spacing: -0.025em; color: #0F1513;">
                ${escapeHtml(title)}
              </h1>
              ${
                subtitle
                  ? `<p style="margin: 10px 0 0 0; font-family: ${FONT_STACK}; font-size: 14.5px; line-height: 1.55; color: #56645F;">${escapeHtml(subtitle)}</p>`
                  : ''
              }
            </td>
          </tr>

          <!-- Dynamic Letter Body -->
          <tr>
            <td class="px-mobile" style="padding: 0 36px 8px 36px;">
              ${bodyHtml}
            </td>
          </tr>

          ${footerBlock}

          <!-- Bottom Architectural Glass Frame -->
          <tr>
            <td style="padding: 0; margin: 0; background-color: transparent; line-height: 0; font-size: 0;">
              <img src="cid:aiml-footer" alt="" width="600" style="display: block; width: 100%; max-width: 600px; height: auto; border: 0;" />
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td></tr></table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}
