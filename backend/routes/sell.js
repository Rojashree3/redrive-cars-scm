const express=require("express");

const router=express.Router();

const {
sellCar
}=require("../controllers/sellController");

router.post("/",sellCar);

module.exports=router;