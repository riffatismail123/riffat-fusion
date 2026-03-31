import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // Port 587 ke liye false hi rahega
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // Aapka 16-character App Password
  },
  tls: {
    // Ye line connection issues ko bypass karne mein help karti hai
    rejectUnauthorized: false,
  },
});