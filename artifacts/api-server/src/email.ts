import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface ApprovalEmailParams {
  firstName: string;
  lastName: string;
  email: string;
  pathwayInterest: string[];
}

const PATHWAY_LABELS: Record<string, string> = {
  "calm-focus": "Calm Focus",
  "high-gear": "High Gear",
  "sleep-easy": "Sleep Easy",
};

function formatPathways(pathways: string[]): string {
  return pathways.map((p) => PATHWAY_LABELS[p] ?? p).join(" + ");
}

export async function sendApprovalEmail(params: ApprovalEmailParams): Promise<void> {
  const { firstName, lastName, email, pathwayInterest } = params;
  const pathwayLabel = formatPathways(pathwayInterest);

  const adminEmail = process.env.ADMIN_EMAIL ?? "help@alicestechservices.com";

  const { error } = await resend.emails.send({
    from: "Golden Synergy <rohan@golden-synergy.com.au>",
    to: adminEmail,
    subject: `[Approval Sent] ${firstName} ${lastName} — Golden Synergy`,
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>You're Approved</title>
</head>
<body style="margin:0;padding:0;background:#0A0A0A;font-family:'DM Sans',Arial,sans-serif;color:#ffffff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0A;padding:48px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#111111;border:1px solid rgba(201,169,110,0.2);padding:48px 40px;">

          <tr>
            <td style="padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,0.08);">
              <p style="margin:0;font-size:11px;letter-spacing:0.2em;color:#C9A96E;text-transform:uppercase;">By CannonBalm Australia</p>
              <h1 style="margin:12px 0 0;font-size:28px;font-weight:700;color:#C9A96E;letter-spacing:0.02em;">Golden Synergy</h1>
            </td>
          </tr>

          <tr>
            <td style="padding-top:36px;">
              <p style="margin:0 0 8px;font-size:13px;letter-spacing:0.15em;color:#C9A96E;text-transform:uppercase;">Approval notification</p>
              <h2 style="margin:0 0 24px;font-size:24px;font-weight:400;color:#ffffff;line-height:1.3;">
                ${firstName} ${lastName} has been approved.
              </h2>

              <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.75);">
                You marked this applicant as <strong style="color:#C9A96E;">approved</strong> in the Golden Synergy admin dashboard. Here are their details:
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(201,169,110,0.06);border:1px solid rgba(201,169,110,0.2);padding:20px 24px;margin-bottom:24px;">
                <tr><td style="padding-bottom:12px;">
                  <p style="margin:0 0 2px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.4);">Name</p>
                  <p style="margin:0;font-size:15px;color:#ffffff;">${firstName} ${lastName}</p>
                </td></tr>
                <tr><td style="padding-bottom:12px;">
                  <p style="margin:0 0 2px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.4);">Email</p>
                  <p style="margin:0;font-size:15px;color:#ffffff;"><a href="mailto:${email}" style="color:#C9A96E;">${email}</a></p>
                </td></tr>
                ${pathwayInterest.length > 0 ? `<tr><td>
                  <p style="margin:0 0 2px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.4);">Pathway</p>
                  <p style="margin:0;font-size:15px;font-weight:600;color:#C9A96E;">${pathwayLabel}</p>
                </td></tr>` : ""}
              </table>

              <p style="margin:0 0 12px;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.75);">
                <strong style="color:rgba(255,255,255,0.5);">Note:</strong> Once you verify your sending domain at resend.com/domains, approval emails will be sent directly to the applicant instead of to this address.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding-top:36px;border-top:1px solid rgba(255,255,255,0.08);margin-top:36px;">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.25);line-height:1.6;">
                Golden Synergy by CannonBalm Australia<br/>
                This is an admin notification sent to you when an applicant is approved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }
}
