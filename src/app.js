const express = require('express');
const itemsRoutes = require('./routes/items');

const app = express();
app.use(express.json());

app.use('/items', itemsRoutes);

const PORT = process.env.PORT || 3099;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
