const Mongoose = require('./db');
const Trip = require('./travlr');

let fs = require('fs');
const trips = JSON.parse(fs.readFileSync('./data/trips.json'));

const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

seedDB().then(async () => {
  await Mongoose.connection.close();
  console.log('Database seeded');
  process.exit();
});