import { config } from "dotenv";
import { createTransport } from "nodemailer";

config();

export const transporter = createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS,
  },
});
