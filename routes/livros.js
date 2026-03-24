const express = require("express");
const router = express.Router();

// "Banco de dados" em memória
let livros = [];

// GET - Listar todos os livros
router.get("/", (req, res) => {
    res.json(livros);
});

// POST - Criar livro
router.post("/", (req, res) => {
    let { titulo, autor, ano, descricao } = req.body;

    // Converte ano para número (caso venha como string)
    ano = Number(ano);

    // VALIDAÇÕES

    // Título obrigatório
    if (!titulo || typeof titulo !== "string") {
        return res.status(400).json({ erro: "Título inválido" });
    }

    // Autor obrigatório
    if (!autor || typeof autor !== "string") {
        return res.status(400).json({ erro: "Autor inválido" });
    }

    // Ano válido
    if (!ano || isNaN(ano)) {
        return res.status(400).json({ erro: "Ano inválido" });
    }

    if (ano < 0 || ano > new Date().getFullYear()) {
        return res.status(400).json({ erro: "Ano fora do intervalo válido" });
    }

    // Descrição opcional, mas se existir deve ser string
    if (descricao && typeof descricao !== "string") {
        return res.status(400).json({ erro: "Descrição inválida" });
    }

    // Criando objeto livro
    const novoLivro = {
        id: livros.length + 1,
        titulo,
        autor,
        ano,
        descricao: descricao || ""
    };

    livros.push(novoLivro);

    res.status(201).json({
        mensagem: "Livro criado com sucesso",
        livro: novoLivro
    });
});

// DELETE - Remover livro
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    // Procura o livro pelo ID
    const index = livros.findIndex(l => l.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "Livro não encontrado" });
    }

    // Remove do array
    const removido = livros.splice(index, 1);

    res.json({
        mensagem: "Livro removido com sucesso",
        livro: removido[0]
    });
});

module.exports = router;