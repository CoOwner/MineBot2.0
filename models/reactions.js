const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    Guild: String,
    Channel: String,
    Messages: String,
    Emoji: String,
    Role: String,
})
module.exports = mongoose.model('rr', schema)