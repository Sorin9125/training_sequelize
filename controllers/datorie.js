const { datorieModel } = require("../models");

const datorieController = {
    createDatorie: async (req, res) => {
        try {
            const datorie = {
                camatariId: req.body.camatariId,
                orezariId: req.body.orezariId,
                suma: req.body.suma,
                motiv: req.body.motiv,
            };
            const datorieCreata = await datorieModel.create(datorie);
            return res.status(200).json(datorieCreata);
        } catch (err) {
            console.log(err);
            return res.status(500).send("Server error");
        }
    }
}
module.exports = datorieController; 
