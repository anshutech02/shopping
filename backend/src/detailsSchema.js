const mongoose = require('mongoose');

const detailsSchema = new mongoose.Schema({
    name : String,
    email: String,
    password: String
});

const DetailsModel = mongoose.model('details', detailsSchema);

module.exports = DetailsModel;