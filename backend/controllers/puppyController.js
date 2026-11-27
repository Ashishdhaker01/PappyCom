
const Puppy = require("../models/Puppy");

// Get all puppies
const getAllPuppies = async (req, res) => {
    try {
        const puppies = await Puppy.find();

        res.status(200).json({
            success: true,
            count: puppies.length,
            data: puppies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single puppy
const getPuppyById = async (req, res) => {
    try {
        const puppy = await Puppy.findById(req.params.id);

        if (!puppy) {
            return res.status(404).json({
                success: false,
                message: "Puppy not found"
            });
        }

        res.status(200).json({
            success: true,
            data: puppy
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Add new puppy
const createPuppy = async (req, res) => {
    try {
        const puppy = await Puppy.create(req.body);

        res.status(201).json({
            success: true,
            message: "Puppy added successfully",
            data: puppy
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update puppy
const updatePuppy = async (req, res) => {
    try {
        const puppy = await Puppy.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!puppy) {
            return res.status(404).json({
                success: false,
                message: "Puppy not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Puppy updated successfully",
            data: puppy
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete puppy
const deletePuppy = async (req, res) => {
    try {
        const puppy = await Puppy.findByIdAndDelete(req.params.id);

        if (!puppy) {
            return res.status(404).json({
                success: false,
                message: "Puppy not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Puppy deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllPuppies,
    getPuppyById,
    createPuppy,
    updatePuppy,
    deletePuppy
};
