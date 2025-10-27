const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
// Parse JSON body
// ✅ Enable CORS before routes
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
const userRoutes = require('./routes/users');
app.use(express.json()); // To parse JSON body
// Test root route
app.get('/', (req, res) => {
  res.send('Hello World!');
});
// connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/user-auth', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));
// connect routes
app.use('/api/users', require('./routes/users'));
// start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
