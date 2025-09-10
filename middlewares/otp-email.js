const nodemailer = require("nodemailer");

module.exports = {
  sendOTP: async (email, otp) => {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "devteam@thaiakitech.com", // Replace with your Gmail email
        pass: "rycw jxcc loxc ehms", // Replace with your Gmail password
      },
    });

    const mailOptions = {
      from: "Election DEV <devteam@thaiakitech.com>", // Replace with your Gmail email
      to: email,
      subject: "Election website OTP verification",
      // text: `Your OTP is: ${otp}`,
      html: `
              <div class="container" style="max-width: 90%; margin: auto; padding-top: 20px">
              <h2 style="text-align:center;">ยินดีต้อนรับ</h2>
                <h4 style="text-align:center;">คุณเข้ามาอย่างเป็นทางการแล้ว ✔</h4>
                <p style="text-align:center;">นี้คือ OTP ของคุณ</p>
                <h1 style="font-size: 40px; letter-spacing: 2px; text-align:center; background-color: #ddd;">${otp}</h1>
              </div>
            `,
    };

    try {
      await transporter.sendMail(mailOptions);
      // console.log("OTP email sent successfully");
    } catch (error) {
      console.error("Error sending OTP email:", error);
    }
  },
};
