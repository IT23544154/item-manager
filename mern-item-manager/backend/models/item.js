const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
    name: {type: String, required: true },
    description: {type: String, requird:true},
    price: {type: Number, required:true}

})