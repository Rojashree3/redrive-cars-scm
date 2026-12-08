const db = require("../config/db");

exports.sellCar = (req,res)=>{

    const {
        car_id,
        user_id,
        price,
        status
    } = req.body;

    const sql = `
    INSERT INTO sell_listing
    (car_id,user_id,price,status)
    VALUES (?,?,?,?)
    `;

    db.query(
        sql,
        [car_id,user_id,price,status],
        (err,result)=>{

            if(err){
                res.status(500).json(err);
            } else {
                res.json({
                    message:"Car Listed Successfully"
                });
            }

        }
    );
};