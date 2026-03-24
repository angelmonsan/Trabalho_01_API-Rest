// Importa o framework Express
const express = require("express");

// Permite requisições de outros locais (front-end)
const cors = require("cors");

// Cria a aplicação
const app = express();

// Porta do servidor
const PORT = 3000;

// Middleware para ler JSON no body das requisições
app.use(express.json());

// Habilita CORS
app.use(cors());

// Permite servir arquivos HTML da pasta "public"
app.use(express.static("public"));

// Rota de teste (verificar se servidor está online)
app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

// Importa as rotas de livros
const livrosRoutes = require("./routes/livros");

// Define prefixo /livros para as rotas
app.use("/livros", livrosRoutes);

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});