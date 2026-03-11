import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const sendVerificationEmail = async (email, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your 4-Digit Verification Code',
      text: `Your verification code is: ${otp}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
          <h2>Verify Your Email</h2>
          <p>Please enter the following 4-digit code to complete your registration:</p>
          <h1 style="font-size: 32px; letter-spacing: 4px; color: #2563eb; background: #f3f4f6; padding: 10px; display: inline-block; border-radius: 8px;">${otp}</h1>
          <p>This code will expire in 15 minutes.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email could not be verified automatically via Gmail.');
    console.log(`\n\n-----------------------------------------`);
    console.log(`[MANUAL VERIFICATION REQUIRED] Verification OTP for ${email}:`);
    console.log(`Your 4-Digit OTP is: ${otp}`);
    console.log(`-----------------------------------------\n\n`);
  }
};

export default sendVerificationEmail;
