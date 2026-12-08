const db = require("../config/db");

exports.contactSeller = (req, res) => {

    const {
        full_name,
        phone,
        email,
        car_name
    } = req.body;

    const sql = `
    INSERT INTO contact_seller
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

            res.send("Seller will contact you shortly.");
        }
    );
};