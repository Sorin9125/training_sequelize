const express = require("express");
const router = express.Router();
const orezarRouter = require("./orezar");

router.use("/orezar", orezarRouter);

module.exports = router;