const express = require("express");
const router = express.Router();
const orezarRouter = require("./orezar");
const datorieRouter = require("./datorie");
const camatarRouter = require("./camatar");

router.use("/orezar", orezarRouter);
router.use("/datorie", datorieRouter);
router.use("/camatar", camatarRouter);

module.exports = router;