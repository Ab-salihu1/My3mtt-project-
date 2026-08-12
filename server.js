const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;


/* =====================================
   MIDDLEWARE
   ===================================== */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


/* =====================================
   TEST ROUTE
   ===================================== */

app.get("/", (req, res) => {

    res.json({
        success: true,
        message:
            "FUSTA Result Management Portal API is running.",
        university:
            "Federal University of Science and Technology, Ankpa, Kogi State"
    });

});


/* =====================================
   HEALTH CHECK
   ===================================== */

app.get("/api/health", (req, res) => {

    res.json({
        success: true,
        status: "online",
        service: "FUSTA Result Management Portal"
    });

});


/* =====================================
   START SERVER
   ===================================== */

app.listen(PORT, () => {

    console.log(
        `FUSTA server running on port ${PORT}`
    );

});