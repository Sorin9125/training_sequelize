const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const port = process.env.PORT;
// const router = require("./routes");

app.get("*", async (req, res) => {
    return res.status(200).send("Muie galati");
})

// app.use("/api", router);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});