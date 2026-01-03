const orezarModel = require("./orezar");
const camatarModel = require("./camatar");
const datorieModel = require("./datorie");

camatarModel.belongsToMany(orezarModel, { through: datorieModel });
orezarModel.belongsToMany(camatarModel, { through: datorieModel });

module.exports = {
    orezarModel,
    camatarModel,
    datorieModel
}