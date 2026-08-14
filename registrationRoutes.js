const express = require("express");
const router = express.Router();

const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an event
router.post("/", async (req, res) => {
    try {
        const { name, email, event } = req.body;

        const selectedEvent = await Event.findById(event);

        if (!selectedEvent) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const registrationCount = await Registration.countDocuments({
            event: event
        });

        if (registrationCount >= selectedEvent.capacity) {
            return res.status(400).json({
                message: "Event is full"
            });
        }

        const registration = new Registration({
            name,
            email,
            event
        });

        const savedRegistration = await registration.save();

        res.status(201).json(savedRegistration);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Get all registrations
router.get("/", async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate("event");

        res.json(registrations);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;