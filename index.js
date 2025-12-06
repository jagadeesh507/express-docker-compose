const express = require('express');
const mongoose = require('mongoose');
var cors = require('cors');
const todoRoutes = require('./routers/todoRouter');
const app = express();
require('dotenv').config();

app.use(express.json());
app.use('/todos', todoRoutes);

mongoose
  .connect(process.env.DATABASE_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));

app.use(cors());
app.listen(3002, () => {
  console.log('Server is running on port 3002');
});
