import nodemailer from "nodemailer";

interface SendCodeOptions {
  to: string;
  code: string;
  name?: string;
}

export async function sendVerificationEmail({ to, code, name }: SendCodeOptions): Promise<{ success: boolean; devCode?: string; message: string }> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || `"EduPortal High School" <noreply@eduportal.school>`;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Email Verification Code</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
        .code-box { background: #eef2ff; border: 2px dashed #6366f1; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px; }
        .code { font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #4338ca; font-family: 'Courier New', Courier, monospace; }
        .notice { font-size: 13px; color: #94a3b8; text-align: center; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">🎓 EDUPORTAL HIGH SCHOOL</div>
        <div class="title">Verify Your Email Address</div>
        <p class="text">Hello ${name ? name : "Student/Parent"},</p>
        <p class="text">Thank you for registering at EduPortal High School. Use the 6-digit confirmation code below to verify your email address and complete your account registration:</p>
        
        <div class="code-box">
          <div class="code">${code}</div>
        </div>

        <p class="text">This code will expire in <strong>10 minutes</strong>. If you did not request this code, please ignore this email.</p>
        
        <div class="notice">🔒 Never share your verification code with anyone.</div>
        
        <div class="footer">
          &copy; ${new Date().getFullYear()} EduPortal High School Administration. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  // Always log to server terminal for instant dev access
  console.log("\n=========================================");
  console.log(`✉️  [REGISTRATION VERIFICATION CODE]`);
  console.log(`📧  Recipient: ${to}`);
  console.log(`🔑  Code:      ${code}`);
  console.log("=========================================\n");

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: smtpFrom,
        to,
        subject: `Your EduPortal Verification Code: ${code}`,
        html: htmlContent,
      });

      return {
        success: true,
        message: `Verification code sent to ${to}`,
      };
    } catch (err: any) {
      console.error("Failed to send real SMTP email, falling back to local verification:", err?.message || err);
      return {
        success: true,
        devCode: code,
        message: `Email sending failed via SMTP, verification code generated for ${to}`,
      };
    }
  }

  // Development fallback when no SMTP configured in .env
  return {
    success: true,
    devCode: code,
    message: `Verification code logged for ${to} (Configure SMTP in .env for live email delivery)`,
  };
}
