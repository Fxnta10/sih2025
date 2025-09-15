// Example of how to use JWT authentication in your routes

// 1. In your main server.js, make sure to include the login routes (no auth needed)
app.use("/api/auth", require("./routes/loginRouter"));

// 2. For protected routes that require authentication, use the middleware
app.use("/api/doctors", require("./routes/doctorRouter")); // Already has auth middleware
app.use("/api/appointments", require("./routes/appointmentRouter")); // Already has auth middleware

// 3. Frontend usage example:
/*
// After login, store the token
const loginResponse = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ hospitalID: 'HOSP001', password: 'password123' })
});
const data = await loginResponse.json();
localStorage.setItem('token', data.token);

// For subsequent API calls, include the token in headers
const response = await fetch('/api/doctors/all', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  }
});
*/

// 4. How to access current hospital ID in your route handlers:
/*
router.get("/example", authenticateToken, async (req, res) => {
  // Access the current logged-in hospital information:
  const hospitalObjectId = req.hospital.id;        // MongoDB ObjectId
  const hospitalCustomId = req.hospital.hospitalId; // Custom hospital ID (like "HOSP001")
  
  console.log("Current hospital ID:", hospitalCustomId);
  console.log("Current hospital ObjectId:", hospitalObjectId);
  
  // Use in your queries
  const doctors = await Doctor.find({ hospitalId: hospitalObjectId });
  const appointments = await Appointment.find({ hospitalId: hospitalCustomId });
  
  res.json({ success: true, data: doctors });
});
*/
