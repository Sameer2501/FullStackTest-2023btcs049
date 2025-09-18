import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
  service: "gmail", // or smtp config
  auth: {
    user: process.env.EMAIL,   // apna gmail
    pass: process.env.PASS,      // Gmail app password
  },
});

export default transporter;
