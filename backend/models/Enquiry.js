
const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        phone: {
            type: String,
            required: true
        },

        puppy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Puppy",
            required: true
        },

        message: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["Pending", "Contacted", "Completed"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

module.exports = Enquiry;
