const mongoose = require('mongoose');
const Trip = require('../models/travlr'); //registering model
const Model = mongoose.model('trips');



const tripsList = async (req, res) => {
    const q = await Model
        .find({})//no filter
        .exec();

    //console log for debugging
    //console.log(q);

    if(!q)
    {  //no data returned
        return res
            .status(404)
            .json(err);
    } else
    {
        return res
            .status(200)
            .json(q);
    }
};

const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode })//no filter
        .exec();

    //console log for debugging
    //console.log(q);

    if(!q)
    {  //no data returned
        return res
            .status(404)
            .json(err);
    } else
    {
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};