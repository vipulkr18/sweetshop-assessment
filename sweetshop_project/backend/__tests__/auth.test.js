const request = require('supertest');
const express = require('express');
const app = express();
app.use(express.json());
const auth = require('../routes/auth');
const db = require('../db');

app.use('/api/auth', auth);

beforeAll(async ()=> {
  // migrate tables
  await require('../migrate');
});

test('register and login', async ()=>{
  await db('users').where({email:'test@example.com'}).del();
  const r = await request(app).post('/api/auth/register').send({name:'t', email:'test@example.com', password:'pass123'});
  expect(r.statusCode).toBe(200);
  const login = await request(app).post('/api/auth/login').send({email:'test@example.com', password:'pass123'});
  expect(login.statusCode).toBe(200);
  expect(login.body.token).toBeDefined();
});