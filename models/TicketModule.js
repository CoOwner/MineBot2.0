const mongoose = require("mongoose");

module.exports = mongoose.model("ticket", mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    type: String,
    creator: String,
    channel: String
}), "tickets");