const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

//Middleware
app.use(cors()); //Allows the future react app to talk to this server
app.use(express.json()); //Allows the server to read json payloads

// Import Routes
const subscriptionRoutes = require('./routes/subscriptions');

//Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((error) => console.error('Database connection failed:', error));

//A simple test route to verify the server is awake
app.get('/', (req, res) => {
  res.send('Subscription Tracker API is running!');
});

//Tell Express to use our routes
//Every route inside the subscriptions.js will now start with /api/subscriptions
app.use('/api/subscriptions', subscriptionRoutes);

//Booting up the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});