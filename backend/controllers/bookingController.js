
const db = require("../config/db");

exports.bookCar = (req, res) => {

   console.log("BOOK CAR API HIT");
    const {
        full_name,
        phone,
        email,
        car_name,
        total_price
    } = req.body;

    const sql = `
    INSERT INTO bookings
    (
        full_name,
        phone,
        email,
        car_name,
        total_price
    )
    VALUES (?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            full_name,
            phone,
            email,
            car_name,
            total_price
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Booking Saved Successfully"
            });

        }
    );
};