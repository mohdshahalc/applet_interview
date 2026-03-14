const express = require('express');
const app = express();
const port = 3000;  
const routes = require('./routes');
const cors = require('cors');

app.use(cors());

app.use(express.json());
app.use('/api', routes);


const mongoose = require('mongoose');   
mongoose.connect('mongodb://localhost:27017/todolist').then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});