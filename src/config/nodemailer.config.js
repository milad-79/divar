import { createTransport } from "nodemailer";

export const transporter = createTransport({
  service: "gmail",
  auth: {
    user: "miladostadi1379@gmail.com",
    pass: "unrb nvpn tltt frpc",
  },
});
