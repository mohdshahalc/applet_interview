const mongoose = require('mongoose');   

const listSchema = new mongoose.Schema({
  title: String
});

module.exports = mongoose.model('List', listSchema);