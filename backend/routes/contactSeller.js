const express = require("express");

const router = express.Router();

const contactSellerController =
require("../controllers/contactSellerController");

router.post(
    "/contact-seller",
    contactSellerController.contactSeller
);

module.exports = router;