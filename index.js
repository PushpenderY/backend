require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello Wrold!')
})

app.get('/InstaGram', (req, res) =>{
    res.send('PushpenderYadav2004')
})

app.get('/login', (req, res) => {
    res.send('<h1>Please Login Your Details to this WebSite</h1>')
})

app.listen(process.env.PORT, () =>{
    console.log(`Example app listening on port ${port}`)
})