const db = require("../config/db");

exports.getFilters = (req,res) => {

    const sql = "SELECT * FROM filters";

    db.query(sql,(err,result)=>{

        if(err){
            res.status(500).json(err);
        } else {
            res.json(result);
        }

    });

};