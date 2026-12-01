import nodemailer from "nodemailer";

interface SendCodeOptions {
  to: string;
  code: string;
  name?: string;
}

export async function sendVerificationEmail({ to, code, name }: SendCodeOptions): Promise<{ success: boolean; emailSent: boolean; devCode?: string; message: string }> {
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
        emailSent: true,
        message: `Verification code sent to ${to}`,
      };
    } catch (err: any) {
      console.error("Failed to send real SMTP email, falling back to local verification:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        message: `Email sending failed via SMTP, verification code generated for ${to}`,
      };
    }
  }

  // Development fallback when no SMTP configured in .env
  return {
    success: true,
    emailSent: false,
    devCode: code,
    message: `Verification code logged for ${to} (Configure SMTP in .env for live email delivery)`,
  };
}

export async function sendPasswordResetEmail({ to, code, name }: SendCodeOptions): Promise<{ success: boolean; emailSent: boolean; devCode?: string; message: string }> {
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
      <title>Password Reset Code</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
        .code-box { background: #fef2f2; border: 2px dashed #ef4444; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px; }
        .code { font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #dc2626; font-family: 'Courier New', Courier, monospace; }
        .notice { font-size: 13px; color: #94a3b8; text-align: center; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">🎓 EDUPORTAL HIGH SCHOOL</div>
        <div class="title">Password Reset Request</div>
        <p class="text">Hello ${name ? name : "User"},</p>
        <p class="text">We received a request to reset your password. Use the 6-digit confirmation code below to reset your credentials:</p>
        
        <div class="code-box">
          <div class="code">${code}</div>
        </div>

        <p class="text">This code will expire in <strong>15 minutes</strong>. If you did not request a password reset, please secure your account immediately.</p>
        
        <div class="notice">🔒 Never share your reset code with anyone.</div>
        
        <div class="footer">
          &copy; ${new Date().getFullYear()} EduPortal High School Administration. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  console.log("\n=========================================");
  console.log(`🔐  [PASSWORD RESET CODE]`);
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
        subject: `Your EduPortal Password Reset Code: ${code}`,
        html: htmlContent,
      });

      return {
        success: true,
        emailSent: true,
        message: `Password reset code sent to ${to}`,
      };
    } catch (err: any) {
      console.error("Failed to send SMTP reset email, falling back to local logging:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        message: `Email sending failed via SMTP, reset code generated for ${to}`,
      };
    }
  }

  return {
    success: true,
    emailSent: false,
    devCode: code,
    message: `Reset code logged for ${to} (Configure SMTP in .env for live email delivery)`,
  };
}

interface WelcomeEmailOptions {
  to: string;
  name?: string;
  role: string;
  code: string;
  resetLink: string;
  identifier?: string;
}

export async function sendWelcomeChangePasswordEmail({ to, name, role, code, resetLink, identifier }: WelcomeEmailOptions): Promise<{ success: boolean; emailSent: boolean; devCode?: string; resetLink: string; message: string }> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || `"EduPortal High School" <noreply@eduportal.school>`;

  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Welcome to EduPortal - Activate Your Account</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .badge { display: inline-block; background-color: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; text-transform: uppercase; margin-bottom: 16px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 20px; }
        .info-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; margin-bottom: 24px; }
        .info-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; border-bottom: 1px solid #f1f5f9; }
        .info-row:last-child { border-bottom: none; }
        .info-label { color: #64748b; font-weight: 500; }
        .info-val { color: #0f172a; font-weight: 700; }
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { background: #4f46e5; color: #ffffff !important; text-decoration: none; padding: 16px 36px; border-radius: 14px; font-weight: 800; font-size: 15px; display: inline-block; box-shadow: 0 4px 14px rgba(79, 70, 229, 0.35); }
        .code-box { background: #f1f5f9; border-radius: 12px; padding: 16px; text-align: center; margin: 20px 0; font-size: 13px; color: #475569; }
        .code { font-family: monospace; font-size: 22px; font-weight: 800; color: #1e293b; letter-spacing: 4px; margin-top: 6px; }
        .url-box { word-break: break-all; font-size: 12px; color: #6366f1; background: #faf5ff; padding: 12px; border-radius: 10px; margin-top: 10px; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">🎓 EDUPORTAL HIGH SCHOOL</div>
        <div class="badge">${roleLabel} Account</div>
        <div class="title">Welcome, ${name || "User"}!</div>
        <p class="text">Your institutional account has been successfully registered by the School Administration. To complete your activation and secure your profile, please set your password using the link below:</p>
        
        <div class="info-card">
          <div class="info-row">
            <span class="info-label">Full Name:</span>
            <span class="info-val">${name || "Registered User"}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Account Role:</span>
            <span class="info-val">${roleLabel}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Official Email:</span>
            <span class="info-val">${to}</span>
          </div>
          ${identifier ? `
          <div class="info-row">
            <span class="info-label">Institutional ID:</span>
            <span class="info-val">${identifier}</span>
          </div>` : ""}
        </div>

        <div class="btn-container">
          <a href="${resetLink}" class="btn" target="_blank">Activate Account & Set Password &rarr;</a>
        </div>

        <div class="code-box">
          <div>Or enter this 6-digit verification code on the portal:</div>
          <div class="code">${code}</div>
        </div>

        <p class="text" style="font-size: 12px;">If the button does not open, copy and paste this verification link into your web browser:</p>
        <div class="url-box">${resetLink}</div>

        <div class="footer">
          &copy; ${new Date().getFullYear()} EduPortal High School Administration. This link expires in 48 hours.
        </div>
      </div>
    </body>
    </html>
  `;

  console.log("\n=========================================");
  console.log(`🎉  [WELCOME & CHANGE PASSWORD EMAIL]`);
  console.log(`📧  Recipient:    ${to} (${name})`);
  console.log(`🛡️  Role:         ${role}`);
  console.log(`🔑  Setup Code:   ${code}`);
  console.log(`🔗  Direct Link:  ${resetLink}`);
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
        subject: `Welcome to EduPortal: Set your password for ${to}`,
        html: htmlContent,
      });

      return {
        success: true,
        emailSent: true,
        resetLink,
        message: `Welcome and password setup link dispatched to ${to}`,
      };
    } catch (err: any) {
      console.error("Failed to send welcome email via SMTP, falling back to local link logging:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        resetLink,
        message: `Email sending failed via SMTP, welcome link logged for ${to}`,
      };
    }
  }

  return {
    success: true,
    emailSent: false,
    devCode: code,
    resetLink,
    message: `Account created. Welcome & change password link logged for ${to}`,
  };
}
