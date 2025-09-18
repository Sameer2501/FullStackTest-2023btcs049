import transporter from '../config/nodeMailer.js';
import Contact from "../models/contactModel.js";

import dotenv from 'dotenv';
dotenv.config();
export const contactController=async(req,res)=>{
    try{
        const {name,email,message}=req.body;
        if(!name || !email ||!message){
            return res.status(400).send({message:"All fields are required"});
        }
        const newContact = new Contact({ name, email, message });
        await newContact.save();
  
    await transporter.sendMail({
  from: `"My Website" <${process.env.EMAIL}>`,
  to: email,
  subject: "🎉 Thank You for Contacting Us!",
  text: `Hi ${name}, thanks for contacting us! We received your message: ${message}`,
  html: `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; background-color: #f9f9f9; border-radius: 10px;">
    <div style="text-align: center; padding-bottom: 20px;">
      <h1 style="color: #6B46C1;">Welcome to My Website, ${name}!</h1>
      <p style="color: #555;">We're thrilled to have you reach out to us.</p>
    </div>

    <div style="background-color: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">
      <p style="font-size: 16px; color: #333;">Hi <strong>${name}</strong>,</p>
      <p style="font-size: 16px; color: #333;">Thank you for contacting us. We've received your message and will get back to you shortly.</p>
      
      <p style="font-size: 16px; color: #333;"><strong>Your Message:</strong></p>
      <p style="font-size: 16px; color: #555; padding: 10px; background-color: #f0f0f0; border-radius: 5px;">${message}</p>

      <p style="font-size: 16px; color: #333;">If you have any more questions, feel free to reply to this email.</p>

      <div style="text-align: center; margin-top: 30px;">
        <a href="https://www.mywebsite.com" style="background-color: #6B46C1; color: #fff; padding: 12px 25px; border-radius: 5px; text-decoration: none; font-weight: bold;">Visit Our Website</a>
      </div>
    </div>

    <p style="font-size: 12px; color: #999; text-align: center; margin-top: 20px;">
      &copy; ${new Date().getFullYear()} My Website. All rights reserved.
    </p>
  </div>
  `,
});


    res.status(200).json({ success: true, message: "Email sent successfully!" });

    }
    catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ success: false, message: "Email sending failed!" });
  }
}