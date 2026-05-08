const express = require('express')
const app = express()
const port = 3002

app.get('/Name', (req, res) => {
  res.send('sanjai')
})
app.get('/Regno', (req, res) => {
  res.send('23ai056')
})
app.get('/Department', (req, res) => {
  res.send('AI&DS')
})
app.get('/Mobile_no', (req, res) => {
  res.send('6380008331')
})
app.get('/Gmail', (req, res) => {
  res.send('sanjaiking4729@gmail.com')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})