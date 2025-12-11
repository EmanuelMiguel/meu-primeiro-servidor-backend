const express = require("express");
const app = express();
const Produto = require("./models/Produtos");
const bodyParser = require("body-parser");

// Configurar BodyParser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/cadastro", (req, res) => {
  Produto.create({
    nome: req.body.nome,
    preco: req.body.preco,
    descricao: req.body.descricao,
  })
    .then(() => {
      res.send("Produto cadastro com sucesso!");
    })
    .catch((error) => {
      res.send("Erro. Não foi possível cadastrar o Produto" + error);
    });
});

app.get("/:nome", (req, res) => {
  Produto.findAll({ where: { nome: req.params.nome } })
    .then((produto) => {
      res.send(produto);
    })
    .catch((error) => {
      res.send("Não foi possível consultar o produto " + error);
    });
});

app.get("/", (req, res) => {
  Produto.findAll()
    .then((produtos) => {
      res.send({ produtos: produtos });
    })
    .catch((error) => {
      res.send("Erro ao buscar os dados!" + error);
    });
});

app.patch("/atualizar/:id", (req, res) => {
  Produto.update(
    {
      nome: req.body.nome,
      preco: req.body.preco,
      descricao: req.body.descricao,
    },
    { where: { id: req.params.id } }
  )
    .then(() => {
      res.send("Sucesso ao atualizar os dados do produto!");
    })
    .catch((error) => {
      res.send("Erro ao atualizar os dados do produto " + error);
    });
});

app.delete("/deletar/:id", (req, res) => {
  Produto.destroy({ where: { id: req.params.id } })
    .then(() => {
      res.send("Os dados foram deletados com sucesso.");
    })
    .catch((error) => {
      res.send("Não foi possível excluir os dados!" + error);
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor está rodando...`);
});
