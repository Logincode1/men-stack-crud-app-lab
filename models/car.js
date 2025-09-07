const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  name: String,
  isAvailable: Boolean,
});

module.exports = mongoose.model("Car", carSchema);

