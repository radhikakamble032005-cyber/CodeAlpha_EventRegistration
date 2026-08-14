const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.post("/", async (req, res) => {
    try {

const { name, description, date, capacity, location } = req.body;
        

const event = new Event({
    name,
    description,
    date,
    capacity,
    location
});




            await event.save();

        res.status(201).json({
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(500).json({
            message: "Event creation failed",
            error: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const events = await Event.find();

        res.json(events);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch events",
            error: error.message
        });
    }
});

module.exports = router;