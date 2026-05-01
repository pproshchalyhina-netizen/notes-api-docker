const express = require('express');
const pool = require('./db');
const app = express();
app.use(express.json());

app.get('/health', (req,res)=>res.json({status:'ok'}));

app.get('/notes', async (req,res)=>{
  const r = await pool.query('SELECT * FROM notes');
  res.json(r.rows);
});

app.post('/notes', async (req,res)=>{
  const {title,content,tags} = req.body;
  const r = await pool.query('INSERT INTO notes(title,content,tags) VALUES($1,$2,$3) RETURNING *',[title,content,tags]);
  res.json(r.rows[0]);
});

app.listen(process.env.PORT, ()=>console.log('running'));