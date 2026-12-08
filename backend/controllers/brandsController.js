const db = require("../config/db");

exports.getBrands = (req,res) => {

    const sql = "SELECT * FROM brands";

    db.query(sql,(err,result)=>{

        if(err){
            res.status(500).json(err);
        } else {
            res.json(result);
        }

    });

};