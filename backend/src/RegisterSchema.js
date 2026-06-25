const mongoose = require('mongoose');

const RegisterSchema = new mongoose.Schema({
    fullname:String,
    email: String,
    password: String
});

module.exports = mongoose.model('Registers', RegisterSchema);
