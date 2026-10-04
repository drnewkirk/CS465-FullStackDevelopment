const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

//trips endpoint route
router
    .route("/trips")
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// GET method for trip by code
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);

module.exports = router;