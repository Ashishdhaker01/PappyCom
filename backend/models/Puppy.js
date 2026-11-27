
const mongoose = require("mongoose");

const puppySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        breed: {
            type: String,
            required: true
        },

        age: {
            type: String,
            required: true
        },

        gender: {
            type: String,
            enum: ["Male", "Female"],
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        description: {
            type: String,
            default: ""
        },

        available: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Puppy = mongoose.model("Puppy", puppySchema);

module.exports = Puppy;
