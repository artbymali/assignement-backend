const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/products', async (req, res) => {
    const result = await db.query('SELECT * FROM products ORDER BY created_at DESC')
    res.json(result.rows)
})

app.post('/api/products', async (req, res) => {
    const { name, image, rating } = req.body
    const result = await db.query('INSERT INTO products (name, image, rating) VALUES ($1, $2, $3) RETURNING *', [name, image, rating])
    res.status(201).json(result.rows[0])
})

app.delete('/api/products/:id', async (req, res) => {
  await db.query('DELETE FROM products WHERE id = $1', [req.params.id])
  res.json({ message: 'Deleted successfully' })
})

app.listen(process.env.PORT, () => {
  console.log(`Backend running on localhost:${process.env.PORT}`)
})