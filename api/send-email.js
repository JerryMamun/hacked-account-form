import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { full_name, alt_email, phone, platform, account_id, hack_date } = req.body;

    // তথ্য চেক করা
    if (!full_name || !alt_email || !phone || !platform || !account_id || !hack_date) {
      return res.status(400).json({ message: 'সব গুরুত্বপূর্ণ ফিল্ড পূরণ করো।' });
    }

    // Mailtrap SMTP সেটআপ
    const transporter = nodemailer.createTransport({
      host: 'sandbox.smtp.mailtrap.io',
      port: 587,
      auth: {
        user: process.env.MAILTRAP_USER, // Mailtrap থেকে পাওয়া Username
        pass: process.env.MAILTRAP_PASS, // Mailtrap থেকে পাওয়া Password
      },
    });

    // ইমেলের তথ্য
    const mailOptions = {
      from: `"${full_name}" <${alt_email}>`,
      to: 'তোমার-ইমেল@example.com', // তুমি যেখানে ইমেল পেতে চাও
      subject: 'নতুন হ্যাকড অ্যাকাউন্ট রিকভারি ফর্ম',
      text: `নাম: ${full_name}\nইমেল: ${alt_email}\nফোন: ${phone}\nপ্ল্যাটফর্ম: ${platform}\nঅ্যাকাউন্ট আইডি: ${account_id}\nহ্যাকের তারিখ: ${hack_date}`,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'ইমেল পাঠানো হয়েছে!' });
    } catch (error) {
      res.status(500).json({ message: 'ইমেল পাঠাতে সমস্যা হয়েছে।', error: error.message });
    }
  } else {
    res.status(405).json({ message: 'শুধু POST রিকোয়েস্ট গ্রহণ করা হয়।' });
  }
}