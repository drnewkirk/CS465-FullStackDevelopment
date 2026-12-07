const mongoose = require('mongoose');
const Trip = require('../models/travlr'); //registering model
const Model = mongoose.model('trips');



const tripsList = async (req, res) => {
    // Return every trip so the admin listing can render the current catalog.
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
    // The trip code is the public identifier used by the admin edit flow.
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
//POST: adds new trips to /trips
const tripsAddTrip = async(req, res) => {
    // Copy only supported trip fields from the request before saving a new document.
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });


    const q= await newTrip.save();

        if(!q)
        {
            return res
                .status(400)
                .json(err);
        } else
        {
            return res
                .status(201)
                .json(q);
        }
    };

// PUT: /trips/:tripCode - Adds a new Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async(req, res) => {
    // Uncomment for debugging
    // console.log(req.params);
    // console.log(req.body);
    // Match by the existing code in the URL and apply the submitted form fields.
    const q = await Model
        .findOneAndUpdate(
            { 'code' : req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();
    if(!q)
    { // Database returned no data
        return res
            .status(400)
            .json(err);
    } else { // Return resulting updated trip
        return res
            .status(201)
            .json(q);
    }
// Uncomment for debugging
// console.log(q);
};



module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};
