const db = require("../config/db");

exports.buyCar = (req,res)=>{

    const {
        request_type,
        user_id,
        car_id
    } = req.body;

    const sql = `
    INSERT INTO buy_request
    (request_type,user_id,car_id)
    VALUES (?,?,?)
    `;

    db.query(
        sql,
        [request_type,user_id,car_id],
        (err,result)=>{

            if(err){
                res.status(500).json(err);
            } else {
                res.json({
                    message:"Buy Request Added"
                });
            }

        }
    );
};