const express = require("express");
const router = express.Router();

const db = require("../config/db");

router.post("/", (req, res) => {

    console.log("CONTACT REQUEST RECEIVED");
    console.log(req.body);

    const {
        full_name,
        email,
        phone,
        message
    } = req.body;

    const sql = `
        INSERT INTO contact_messages
        (full_name, email, phone, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [full_name, email, phone, message],
        (err, result) => {

            if (err) {
                console.log("DATABASE ERROR:");
                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            console.log("MESSAGE SAVED");

            res.json({
                message: "Saved Successfully"
            });

        }
    );

});

module.exports = router;