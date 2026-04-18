const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// liberar acesso externo (importante pro mobile)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', '*');
    next();
});

app.post('/calcular', (req, res) => {
    const { valor, taxa, meses } = req.body;

    const P = parseFloat(valor);
    const i = parseFloat(taxa) / 100;
    const t = parseInt(meses);

    if (!P || !i || !t) {
        return res.status(400).json({ erro: 'Dados inválidos' });
    }

    /*if(P = NULL || P == 0) {
        return res.status(400).json({ erro: 'É necessário informar um valor' })
    }*/

    const juros = P * i * t;
    const total = P + juros;

    res.json({
        juros: juros.toFixed(2),
        total: total.toFixed(2)
    });
});

// app.listen(3000, () => {
//     console.log('Servidor rodando em http://localhost:3000');
// });

app.listen(3000, '0.0.0.0', () => {
    console.log('API rodando em http://192.168.56.1:3000');
});