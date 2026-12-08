const express = require("express");

const router = express.Router();

const inspectionController =
require("../controllers/inspectionController");

router.post(
    "/book-inspection",
    inspectionController.bookInspection
);

module.exports = router;