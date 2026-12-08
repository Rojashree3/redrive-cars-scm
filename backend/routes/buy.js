const express=require("express");

const router=express.Router();

const {
buyCar
}=require("../controllers/buyController");

router.post("/",buyCar);

module.exports=router;