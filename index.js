const express = require('express')
const app = express()
const port = 3000

app.get('/HealthCheck', (req, res) => {res.send('El sistema está funcionando bien!')})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})