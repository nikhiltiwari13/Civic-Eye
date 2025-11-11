const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const userRoute = require('./routes/UserRoutes');
const complaintRoute = require('./routes/ComplaintRoutes');
const adminRoute = require('./routes/AdminRoutes');

const dotenv = require('dotenv');
dotenv.config();

// Middleware to parse JSON requests
app.use(express.json());
app.use(cors()); //Allows frontend to connect to backend

app.use(express.urlencoded({ extended: true })); //middleware parses URL-encoded form data
// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); //This makes my uploaded images accessible publicly.

app.use('/api/user', userRoute);
app.use('/api/complaint', complaintRoute);
app.use('/api/admin',adminRoute);

// Connect to database
connectDB();

app.listen(process.env.PORT, () =>
  console.log('Server is running on port ' + process.env.PORT)
);
