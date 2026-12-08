const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    {id: 1, titulo: 'Verde, Branco, Amarelo e Sangue Azul', autor: 'Jorge Lee', preco: 67.99, promocao: true},
    {id: 2, titulo: 'A Princesa e os Impostos de Renda', autor: 'Walter Diss', preco: 40.99, promocao: true},
    {id: 3, titulo: 'Os Três Cozinheiros', autor: 'Fulano Martins', preco: 149.90, promocao: true}
];

let proximoId = Math.max(...produtos.map(produto => produto.id)) + 1;

app.get('/produtos', (req, res) => {
    res.status(200).json([...produtos].sort((a, b) => a.preco - b.preco));
});

app.get('/promocoes', (req, res) => {
    const produtosEmPromocao = produtos.filter(produto => produto.promocao);

    if (produtosEmPromocao.length === 0) {
        return res.status(404).json({mensagem: 'Nenhum livro em promoção'});
    }

    const indiceAleatorio = Math.floor(Math.random() * produtosEmPromocao.length);
    res.status(200).json(produtosEmPromocao[indiceAleatorio]);
});

app.get('/produtos/:id', (req, res) => {
    const produto = produtos.find(item => item.id === Number(req.params.id));

    if (!produto) {
        return res.status(404).json({mensagem: 'Produto não encontrado'});
    }

    res.status(200).json(produto);
});

app.post('/produtos', (req, res) => {
    const produto = {
        ...req.body,
        id: proximoId++,
        promocao: Number(req.body.preco) < 100
    };

    produtos.push(produto);
    res.status(201).json(produto);
});

app.delete('/produtos/:id', (req, res) => {
    const indice = produtos.findIndex(item => item.id === Number(req.params.id));

    if (indice === -1) {
        return res.status(404).json({mensagem: 'Produto não encontrado'});
    }

    const [produtoRemovido] = produtos.splice(indice, 1);
    res.status(200).json(produtoRemovido);
});

if (require.main === module) {
    const porta = process.env.PORT || 3000;
    app.listen(porta, () => console.log(`API rodando na porta http://localhost:3000`));
}

module.exports = app;