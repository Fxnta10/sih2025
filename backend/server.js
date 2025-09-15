const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

const loginRouter = require("./routes/loginRouter");
const doctorRouter = require("./routes/doctorRouter");
const appointmentRouter = require("./routes/appointmentRouter");

const port = process.env.PORT || "9000";
const mongoURI = process.env.MONGOURI || "";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/admin", loginRouter); //Handles login routes
app.use("/api/appointments", appointmentRouter); //CRUD of Appointments and state update
app.use("/api/admin/doctors", doctorRouter); //Handles CRUD of doctors and availability

app.get("/", (req, res) => {
  console.log(req);
  return res.status(234).send("Testing Routes ");
});

mongoose
  .connect(mongoURI, {
    serverSelectionTimeoutMS: 10000, // Keep trying to send operations for 10 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  })
  .then(() => {
    console.log("Successfully connected to MongoDB Atlas");
    // console.log("Database name:", mongoose.connection.name);
    app.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB Atlas:");
  });
