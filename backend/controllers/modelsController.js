const db = require("../config/db");

exports.getModelsByBrand = (req, res) => {

    const sql = `
        SELECT *
        FROM models
        WHERE brand_id = ?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if(err){
            res.status(500).json(err);
        } else {
            res.json(result);
        }

    });

};