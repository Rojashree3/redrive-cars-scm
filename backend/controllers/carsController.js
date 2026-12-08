const db = require("../config/db");

exports.getCars = (req,res) => {

    const sql = `
        SELECT 
            cars.*,
            models.model_name
        FROM cars
        JOIN models
        ON cars.model_id = models.model_id
    `;

    db.query(sql,(err,result)=>{

        if(err){
            res.status(500).json(err);
        } else {
            res.json(result);
        }

    });

};
exports.getCarById = (req, res) => {

    const sql = `
        SELECT
            cars.*,
            models.model_name
        FROM cars
        JOIN models
        ON cars.model_id = models.model_id
        WHERE cars.car_id = ?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if(err){
            res.status(500).json(err);
        } else {
            res.json(result[0]);
        }

    });

};