const { datorieController } = require("../controllers");
const express = require('express');
const router = express.Router();

router.post("/createDatorie", datorieController.createDatorie);

module.exports = router;