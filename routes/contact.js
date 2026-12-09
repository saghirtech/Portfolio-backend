const express = require("express");
const { sendEmail } = require("../services/mailer");

const router = express.Router();

router.post("/send", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ message: "All fields required" });
    }

    try {
        await sendEmail({ name, email, subject, message });
        res.json({ message: "Email sent!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Email failed" });
    }
});

module.exports = router;
