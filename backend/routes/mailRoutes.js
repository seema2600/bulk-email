const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
const Email = require("../models/Email");

// CREATE MAIL TRANSPORTER
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


// SEND EMAIL + SAVE TO DB
router.post("/send", async (req, res) => {
  try {
    const { to, subject, text } = req.body;

    // send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
    });

    // save in MongoDB
    const newEmail = new Email({
      to,
      subject,
      text,
      status: "sent",
    });

    await newEmail.save();

    res.json({ message: "Email sent & saved to DB" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send email" });
  }
});


// GET EMAIL HISTORY
router.get("/history", async (req, res) => {
  try {
    const emails = await Email.find().sort({ createdAt: -1 });
    res.json(emails);
  } catch (error) {
    res.status(500).json({ message: "Error fetching email history" });
  }
});


module.exports = router;