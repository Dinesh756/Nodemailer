const nodemailer = require("nodemailer");
const express = require("express");
const app = express();
const path = require("path");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const dbPath = path.join(__dirname, "userdata.db");

app.use(express.json());

app.listen(3004, () => {
  console.log("The server is running at http://localhost:3000");
});

app.post("/send-otp", async (req, res) => {
  const otp = Math.floor(100000 + Math.random() * 900000); // generate OTP

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com", // ✅ fixed here
    port: 587,
    secure: false,
    auth: {
      user: "nalliboinadinesh9441@gmail.com",
      pass: "buqkcclkpgzunakx", // Use app password
    },
  });

  const mailOptions = {
    from: "nalliboinadinesh9441@gmail.com",
    to: "nalliboinadinesh@gmail.com",
    subject: "Sample send message to mail",
    text: `Hello! Your OTP is ${otp}. Please use this to complete your login.`,
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log("Error occurred:", error);
      res.status(500).send("Failed to send OTP.");
    } else {
      console.log("Email sent successfully:", info.response);
      res.send("OTP sent to email!");
    }
  });
});
