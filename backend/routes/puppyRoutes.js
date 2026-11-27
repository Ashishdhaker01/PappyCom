
const express = require("express");
const router = express.Router();

const {
    getAllPuppies,
    getPuppyById,
    createPuppy,
    updatePuppy,
    deletePuppy
} = require("../controllers/puppyController");

// GET all puppies
router.get("/", getAllPuppies);

// GET single puppy
router.get("/:id", getPuppyById);

// POST new puppy
router.post("/", createPuppy);

// UPDATE puppy
router.put("/:id", updatePuppy);

// DELETE puppy
router.delete("/:id", deletePuppy);

module.exports = router;
