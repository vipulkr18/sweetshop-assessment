require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 4000;
const db = require('./db');
const auth = require('./routes/auth');
const sweets = require('./routes/sweets');

app.use(cors());
app.use(express.json());

app.use('/api/auth', auth);
app.use('/api/sweets', sweets);

app.get('/', (req,res)=> res.json({message: 'Sweet Shop API running'}));

app.listen(port, ()=> console.log('Server running on', port));