import transporter from "../Config/nodemailer.config.js";   // fixed: capital C

/**
 * Send an email via Nodemailer.
 * @param {{ email: string, subject: string, message?: string, html?: string }} options
 */
export const sendEmail = async ({ email, subject, message, html }) => {
  const mailOptions = {
    from:    `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
    to:      email,
    subject,
    text:    message,
    html,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log("📧  Email sent:", info.messageId);
  return info;
};
