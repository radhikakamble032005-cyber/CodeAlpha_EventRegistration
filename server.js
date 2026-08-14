const express = require("express");
require("dotenv").config();

const mongoose = require("mongoose");

const app = express();

mongoose.connect(process.env.MONGO_URI)


    .then(() => console.log("MongoDB connected"))
    .catch((error) => console.log("MongoDB connection error:", error));


const registrationRoutes = require("./routes/registrationRoutes");
const eventRoutes = require("./routes/eventRoutes");

app.use(express.json());
app.use("/registrations", registrationRoutes);

	app.use("/events", eventRoutes);





app.get("/", (req, res) => {
    res.json({
        message: "Event Registration API is running"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});