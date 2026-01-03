const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    productId: String,
    variant: {
        color: {
            type: String,
            required: true,
        },
        ram: {
            type: String,
            required: true,
        },
        storage: {
            type: String,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            default: 1,
            min: 1
        }
    },
},
    {
        timestamps: true,
    }
);

const cartdata = mongoose.model("cartdata", cartSchema);

module.exports = cartdata;