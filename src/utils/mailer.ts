import nodemailer from "nodemailer";
import { AppError } from "../shared/app.error";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    await transporter.sendMail({
      from: `"Book App" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
  } catch (err) {
    console.error(err);
    throw AppError.internal("Failed to send email");
  }
}

export async function sendVerificationEmail(to: string, token: string) {
  const verificationLink = `${process.env.APP_URL}/auth/verify?token=${token}`;
  const html = `<p>Click the link below to verify your account:</p><a href="${verificationLink}">${verificationLink}</a>`;
  await sendEmail(to, "Verify your email address", html);
}

export async function sendResetPasswordEmail(to: string, token: string) {
  const resetLink = `${process.env.APP_URL}/auth/reset-password?token=${token}`;
  const html = `<p>Click the link below to reset your password:</p><a href="${resetLink}">${resetLink}</a>`;
  await sendEmail(to, "Reset your password", html);
}

export { transporter };
