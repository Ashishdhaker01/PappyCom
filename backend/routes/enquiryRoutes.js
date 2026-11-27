
const express = require("express");
const router = express.Router();

const {
    createEnquiry,
    getAllEnquiries,
    updateEnquiryStatus
} = require("../controllers/enquiryController");

// POST - Create enquiry
router.post("/", createEnquiry);

// GET - Get all enquiries
router.get("/", getAllEnquiries);

// PUT - Update enquiry status
router.put("/:id", updateEnquiryStatus);

module.exports = router;
