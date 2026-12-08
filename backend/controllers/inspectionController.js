const db = require("../config/db");

exports.bookInspection = (req, res) => {

    const {
        full_name,
        phone,
        email,
        inspection_date,
        time_slot,
        address
    } = req.body;

    const sql = `
    INSERT INTO inspection_booking
    (
        full_name,
        phone,
        email,
        inspection_date,
        time_slot,
        address
    )
    VALUES (?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            full_name,
            phone,
            email,
            inspection_date,
            time_slot,
            address
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Inspection Booked Successfully"
            });

        }
    );
};