const express = require('express')
const { getConnection } = require('./db/connect-mongo');
const cors = require('cors')

require('dotenv').config()

const app = express()
app.use(cors());
app.use(express.json()); 

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
})

getConnection();

app.use('/api/director', require('./routes/director'));
app.use('/api/genero', require('./routes/genero'));
app.use('/api/productora', require('./routes/productora'));
app.use('/api/tipo', require('./routes/tipo'))
app.use('/api/media', require('./routes/media'));

app.get('/', (req, res) => {
  res.send('Backend IUD Movies funcionando');
});
