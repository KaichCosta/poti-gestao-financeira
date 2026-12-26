const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', 1);

app.use(cors());

app.use(express.json());

// Vincula o arquivo principal de rotas
app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`🚀 Servidor Poti rodando com sucesso na porta ${PORT}`);
});