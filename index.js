import express from 'express'
import dotenv from 'dotenv/config'

const app = express()
const port = process.env.PORT||3000

app.get('/HealthCheck', (req, res) => {res.send('El sistema está funcionando bien!')})


app.listen(port, () => {
  
  
  console.log(`Example app listening on port ${port}`)
})