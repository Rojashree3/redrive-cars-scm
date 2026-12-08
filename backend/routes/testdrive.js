const express = require("express");

const router = express.Router();

const testDriveController =
require("../controllers/testDriveController");

router.post(
    "/test-drive",
    testDriveController.bookTestDrive
);

module.exports = router;