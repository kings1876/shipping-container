import nodemailer from 'nodemailer';
import { SITE_NAME } from './site';

/** Public sales address: the From of every reply and the default inbox for new leads. */
export const SALES_EMAIL = 'sales@steelridgecontainer.org';

/** Mail settings come from environment variables; without them callers report "not configured" instead of pretending to send. */
export function mailConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, LEAD_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: SMTP_FROM || SMTP_USER,
    to: LEAD_EMAIL || SALES_EMAIL,
  };
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

type Mail = { to: string; subject: string; text: string; html: string; replyTo?: string; bcc?: string };

/** Sends one email as the sales address. Throws when mail is not configured or the send fails. */
export async function sendMail(mail: Mail): Promise<void> {
  const cfg = mailConfig();
  if (!cfg) throw new Error('not-configured');
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    auth: { user: cfg.user, pass: cfg.pass },
  });
  await transport.sendMail({ from: `${SITE_NAME} <${cfg.from}>`, ...mail });
}

/** Light email shell (white body, dark brand band): dark bodies get force-inverted by Gmail and Zoho dark mode. */
export function emailShell(title: string, bodyHtml: string): string {
  return `<div style="background:#f1f5f9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden" cellpadding="0" cellspacing="0">
<tr><td style="background:#0f2540;padding:16px 24px;color:#ffffff;font-size:18px;font-weight:bold">${esc(SITE_NAME)}<span style="color:#f28c1e"> &middot; ${esc(title)}</span></td></tr>
<tr><td style="padding:24px;color:#0f172a;font-size:15px;line-height:1.55">${bodyHtml}</td></tr>
<tr><td style="padding:16px 24px;background:#f8fafc;color:#64748b;font-size:12px">${esc(SITE_NAME)} &middot; ${esc(SALES_EMAIL)} &middot; steelridgecontainer.org</td></tr>
</table></div>`;
}
