const mongoose = require("mongoose");

const EmailSchema = new mongoose.Schema({
  to: String,
  subject: String,
  text: String,
  status: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Email", EmailSchema);