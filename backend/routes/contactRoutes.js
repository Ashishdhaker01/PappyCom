
const express = require("express");
const router = express.Router();

const {
    createContact,
    getAllContacts
} = require("../controllers/contactController");

// Submit a new enquiry
router.post("/", createContact);

// View all enquiries
router.get("/", getAllContacts);

module.exports = router;
