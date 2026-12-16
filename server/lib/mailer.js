import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';
import {
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  FROM_EMAIL,
  TO_EMAIL,
} from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cachedAssetBuffers = new Map();

/**
 * Loads a public email image asset once into memory for native inline CID embedding.
 */
function getInlineAssetBuffer(fileName) {
  if (cachedAssetBuffers.has(fileName)) return cachedAssetBuffers.get(fileName);
  const candidates = [
    path.join(__dirname, '..', '..', 'public', fileName),
    path.join(__dirname, '..', '..', 'dist', fileName),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      const buf = fs.readFileSync(candidate);
      cachedAssetBuffers.set(fileName, buf);
      return buf;
    }
  }
  return null;
}

const INLINE_EMAIL_ASSETS = [
  { cid: 'aiml-banner', fileName: 'email-banner.jpg', attachName: 'aiml-partner-banner.jpg', contentType: 'image/jpeg' },
  { cid: 'aiml-footer', fileName: 'email-footer.jpg', attachName: 'aiml-partner-footer.jpg', contentType: 'image/jpeg' },
];

/**
 * Ensures inline CID image attachments referenced in HTML are included automatically.
 */
function withInlineAssets(html, attachments = []) {
  const list = Array.isArray(attachments) ? [...attachments] : [];
  if (typeof html !== 'string') return list;

  for (const asset of INLINE_EMAIL_ASSETS) {
    if (html.includes(`cid:${asset.cid}`)) {
      const exists = list.some((att) => att.contentId === asset.cid || att.cid === asset.cid);
      if (!exists) {
        const buf = getInlineAssetBuffer(asset.fileName);
        if (buf) {
          list.push({
            filename: asset.attachName,
            content: buf,
            contentType: asset.contentType,
            contentId: asset.cid,
            cid: asset.cid,
          });
        }
      }
    }
  }
  return list;
}

/**
 * Rewrites the email address inside a "Display Name <addr>" string while keeping the display name.
 */
function formatSender(rawFrom, targetAddress) {
  if (!rawFrom) return `"AIML Partner" <${targetAddress}>`;
  const match = String(rawFrom).match(/^\s*(.*?)\s*<[^>]+>\s*$/);
  if (match && match[1]) {
    return `${match[1].trim()} <${targetAddress}>`;
  }
  return `"AIML Partner" <${targetAddress}>`;
}

/**
 * Normalizes a string or array recipient list into clean email strings.
 */
function normalizeRecipients(to) {
  if (!to) return [];
  if (Array.isArray(to)) {
    return to.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(to)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Converts Nodemailer attachment entries into Resend SDK attachment format.
 */
function normalizeAttachmentsForResend(attachments) {
  if (!Array.isArray(attachments) || attachments.length === 0) return undefined;
  return attachments.map((att) => {
    const rawContent = att.content;
    const bufferContent = Buffer.isBuffer(rawContent)
      ? rawContent
      : Buffer.from(String(rawContent || ''), 'utf-8');

    const normalized = {
      filename: att.filename || 'attachment',
      content: bufferContent,
    };
    if (att.contentType) {
      normalized.contentType = att.contentType;
    }
    if (att.contentId || att.cid) {
      normalized.contentId = att.contentId || att.cid;
    }
    return normalized;
  });
}

/**
 * Generates a readable plain-text multipart fallback from HTML email bodies
 * to maximize primary-inbox deliverability and accessibility.
 */
export function buildPlainTextFallback(html = '') {
  return String(html)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<(br|\/tr|\/p|\/div|\/li|\/h[1-6])[^>]*>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&zwnj;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&middot;/g, '·')
    .replace(/&bull;/g, '•')
    .replace(/&rarr;/g, '->')
    .replace(/&copy;/g, '©')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/**
 * Creates a configured Nodemailer SMTP transporter for fallback transport.
 * Dynamically imports nodemailer to avoid bundling issues.
 */
export async function createTransporter() {
  const nodemailer = (await import('nodemailer')).default;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

/**
 * Sends a single email payload through the Resend SDK.
 */
async function sendViaResend(resend, mailOptions) {
  const recipients = normalizeRecipients(mailOptions.to);
  if (recipients.length === 0) {
    throw new Error('No recipients specified for Resend transmission.');
  }

  const payload = {
    from: formatSender(mailOptions.from, RESEND_FROM_EMAIL),
    to: recipients,
    subject: mailOptions.subject,
    html: mailOptions.html,
    text: mailOptions.text || buildPlainTextFallback(mailOptions.html),
  };

  if (mailOptions.replyTo) {
    payload.replyTo = mailOptions.replyTo;
  }

  const mergedAttachments = withInlineAssets(mailOptions.html, mailOptions.attachments);
  const attachments = normalizeAttachmentsForResend(mergedAttachments);
  if (attachments) {
    payload.attachments = attachments;
  }

  const { data, error } = await resend.emails.send(payload);
  if (error) {
    throw new Error(error.message || JSON.stringify(error));
  }
  return data?.id;
}

/**
 * Sends client + admin transactional emails using Resend as primary transport
 * and Nodemailer SMTP as fallback when RESEND_API_KEY is unset or fails.
 */
export async function sendEmails(clientMailOptions, adminMailOptions, logTag = '[Mailer]') {
  // Primary transport: Resend
  if (RESEND_API_KEY) {
    try {
      const resend = new Resend(RESEND_API_KEY);

      console.log(`${logTag} [Resend] Sending client email to: ${clientMailOptions.to}...`);
      const clientMessageId = await sendViaResend(resend, clientMailOptions);

      console.log(`${logTag} [Resend] Sending admin notification to: ${adminMailOptions.to}...`);
      const adminMessageId = await sendViaResend(resend, adminMailOptions);

      console.log(`${logTag} [Resend] Transmitted cleanly (client=${clientMessageId}, admin=${adminMessageId}).`);
      return {
        status: 'sent',
        provider: 'resend',
        clientMessageId,
        messageId: adminMessageId,
      };
    } catch (resendErr) {
      console.warn(`${logTag} [Resend] Notice: ${resendErr.message}`);
      if (!SMTP_PASS) {
        return { status: 'recorded', provider: 'resend', error: resendErr.message };
      }
      console.log(`${logTag} Falling back to SMTP transport...`);
    }
  }

  // Fallback transport: Hostinger / Nodemailer SMTP
  if (!SMTP_PASS) {
    console.log(`${logTag} Neither RESEND_API_KEY nor SMTP_PASS is set. Emails skipped (dev mode).`);
    return { status: 'mocked', provider: 'none' };
  }

  try {
    const transporter = await createTransporter();

    const clientPayload = {
      ...clientMailOptions,
      from: formatSender(clientMailOptions.from, FROM_EMAIL),
      text: clientMailOptions.text || buildPlainTextFallback(clientMailOptions.html),
      attachments: withInlineAssets(clientMailOptions.html, clientMailOptions.attachments),
    };
    const adminPayload = {
      ...adminMailOptions,
      from: formatSender(adminMailOptions.from, FROM_EMAIL),
      text: adminMailOptions.text || buildPlainTextFallback(adminMailOptions.html),
      attachments: withInlineAssets(adminMailOptions.html, adminMailOptions.attachments),
    };

    console.log(`${logTag} [SMTP] Sending email to client: ${clientPayload.to}...`);
    await transporter.sendMail(clientPayload);

    console.log(`${logTag} [SMTP] Sending email to admin: ${adminPayload.to}...`);
    const info = await transporter.sendMail(adminPayload);

    console.log(`${logTag} [SMTP] Transmitted successfully: ${info.messageId}`);
    return { status: 'sent', provider: 'smtp', messageId: info.messageId };
  } catch (smtpErr) {
    console.warn(`${logTag} [SMTP] Notice: ${smtpErr.message}. Recorded locally.`);
    return { status: 'recorded', provider: 'smtp', error: smtpErr.message };
  }
}

export { FROM_EMAIL, TO_EMAIL };
