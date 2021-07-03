const mongoose = require("mongoose");

// pending = if the suggestion hasn't been accepted.
// accepted = if the suggestion was suggested.

module.exports = mongoose.model("suggestion", mongoose.Schema({
    _id: mongoose.Types.ObjectId,
    uuid: String,
    message: String,
    channel: String,
    pending: Boolean,
    approved: Boolean,
    suggestedBy: String,
    acceptedModerator: String,
    addedAt: Number,
    approvedAt: Number
}), "suggestions");