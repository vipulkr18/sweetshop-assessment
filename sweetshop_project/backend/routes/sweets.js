const express = require('express');
const router = express.Router();
const db = require('../db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

function authMiddleware(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({error:'no token'});
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  }catch(e){
    return res.status(401).json({error:'invalid token'});
  }
}

router.get('/', async (req,res)=>{
  const sweets = await db('sweets').select('*');
  res.json(sweets);
});

router.post('/', authMiddleware, async (req,res)=>{
  const {name,category,price,quantity} = req.body;
  const [id] = await db('sweets').insert({name,category,price,quantity});
  res.json({id});
});

router.get('/search', async (req,res)=>{
  const {q, minPrice, maxPrice, category} = req.query;
  let query = db('sweets');
  if(q) query = query.where('name','like',`%${q}%`);
  if(category) query = query.where('category', category);
  if(minPrice) query = query.where('price','>=', parseFloat(minPrice));
  if(maxPrice) query = query.where('price','<=', parseFloat(maxPrice));
  const rows = await query.select('*');
  res.json(rows);
});

router.put('/:id', authMiddleware, async (req,res)=>{
  const id = req.params.id;
  await db('sweets').where({id}).update(req.body);
  res.json({updated: true});
});

router.delete('/:id', authMiddleware, async (req,res)=>{
  if(!req.user.is_admin) return res.status(403).json({error:'admin only'});
  const id = req.params.id;
  await db('sweets').where({id}).del();
  res.json({deleted: true});
});

router.post('/:id/purchase', authMiddleware, async (req,res)=>{
  const id = req.params.id;
  const item = await db('sweets').where({id}).first();
  if(!item) return res.status(404).json({error:'not found'});
  if(item.quantity <= 0) return res.status(400).json({error:'out of stock'});
  await db('sweets').where({id}).update({quantity: item.quantity - 1});
  res.json({purchased: true});
});

router.post('/:id/restock', authMiddleware, async (req,res)=>{
  if(!req.user.is_admin) return res.status(403).json({error:'admin only'});
  const id = req.params.id;
  const {amount} = req.body;
  const item = await db('sweets').where({id}).first();
  if(!item) return res.status(404).json({error:'not found'});
  await db('sweets').where({id}).update({quantity: item.quantity + (parseInt(amount)||0)});
  res.json({restocked: true});
});

module.exports = router;