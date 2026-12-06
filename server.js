const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require("dns");
const path = require('path');
const Todo = require('./models/Todo');
require('dotenv').config();

dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded())
app.use(express.static('public'))

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tododb')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use('/api/todos', require('./routes/todos'));

app.get('/', (req, res) => { res.json({ message: 'Todo API is running' }); });

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./public", "index.html"));
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { console.log(`Server running on port ${PORT}`); });