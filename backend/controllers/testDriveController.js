const db = require("../config/db");

exports.bookTestDrive = (req, res) => {

    const {
        full_name,
        phone,
        email,
        car_name
    } = req.body;

    const sql = `
    INSERT INTO test_drive
    (
        full_name,
        phone,
        email,
        car_name
    )
    VALUES (?,?,?,?)
    `;

    db.query(
        sql,
        [
            full_name,
            phone,
            email,
            car_name
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.send("Test Drive Booked Successfully");
        }
    );
};