
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");
const Contact = require("./models/Contact");

const puppyRoutes = require("./routes/puppyRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/puppies", puppyRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/auth", authRoutes);

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to TeddyPups API"
    });
});

// Save customer enquiry
app.post("/api/contacts", async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email and message are required"
            });
        }

        const contact = await Contact.create({
            name,
            email,
            phone,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            message: "Enquiry saved successfully",
            data: contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get all customer enquiries
app.get("/api/contacts", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({
            createdAt: -1
        });

        res.json({
            success: true,
            count: contacts.length,
            data: contacts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Home route
app.get("/", (req, res) => {
    res.send("TeddyPups Backend is Running Successfully!");
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("TeddyPups Backend Started!");
            console.log(`Server: http://localhost:${PORT}`);
            console.log("Auth API: /api/auth");
            console.log("Puppy API: /api/puppies");
            console.log("Contact API: /api/contacts");
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
