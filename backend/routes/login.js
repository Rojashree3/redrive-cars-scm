const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req,res)=>{

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            if(result.length === 0){
                return res.json({
                    success:false,
                    message:"Account Not Found"
                });
            }

            if(result[0].password !== password){
                return res.json({
                    success:false,
                    message:"Incorrect Password"
                });
            }

            return res.json({
                success:true,
                message:"Login Successful"
            });
        }
    );
});

module.exports = router;