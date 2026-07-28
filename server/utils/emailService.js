/**
 * Simple email sender using nodemailer with a plain SMTP transport.
 * Used for password-reset links (OTP verification now happens via SMS).
 */
const nodemailer = require("nodemailer");
const dotenv = require('dotenv');
dotenv.config();
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: Number(process.env.EMAIL_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ email, subject, message }) => {
  try {
    await transporter.sendMail({
      from: `"MailGen AI" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      text: message,
      html: `<p>${String(message).replace(/\n/g, "<br/>")}</p>`,
    });
    return { success: true };
  } catch (error) {
    console.error("Email sending error:", error.message);
    // Never throw — callers should be able to continue even if email fails.
    return { success: false, error: error.message };
  }
};

module.exports = sendEmail;
