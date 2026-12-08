const express = require("express");
const router = express.Router();

const db = require("../config/db");

router.post("/", (req,res)=>{

    const {
        name,
        email,
        phone,
        password
    } = req.body;

    const sql = `
        INSERT INTO users
        (name,email,phone,password)
        VALUES (?,?,?,?)
    `;

    db.query(
        sql,
        [name,email,phone,password],
        (err,result)=>{

            if(err){
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({
                message:"Account Created"
            });

        }
    );

});

module.exports = router;