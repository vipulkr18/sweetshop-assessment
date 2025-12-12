const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

router.post('/register', async (req,res)=>{
  const {name,email,password} = req.body;
  if(!email || !password) return res.status(400).json({error:'email/password required'});
  const hashed = await bcrypt.hash(password,8);
  try{
    const [id] = await db('users').insert({name,email,password:hashed});
    res.json({id, name, email});
  }catch(e){
    res.status(400).json({error: 'email may already exist'});
  }
});

router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  const user = await db('users').where({email}).first();
  if(!user) return res.status(400).json({error:'invalid credentials'});
  const ok = await bcrypt.compare(password,user.password);
  if(!ok) return res.status(400).json({error:'invalid credentials'});
  const token = jwt.sign({id:user.id, is_admin:user.is_admin}, JWT_SECRET, {expiresIn:'7d'});
  res.json({token});
});

module.exports = router;