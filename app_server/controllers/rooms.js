var fs = require('fs');
var lodging = JSON.parse(fs.readFileSync('./data/rooms.json','utf8'));

/* GET travel view */
const rooms = (req, res) => {
    res.render('rooms', {title: 'Travlr Getaways', lodging});
};

module.exports = {
        rooms
}; 