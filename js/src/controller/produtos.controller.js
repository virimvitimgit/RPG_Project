const produtosmodel = require("../model/produtos.model")

const adicionar = async (req, res) => {
    try {
    const resposta = await produtosmodel.adicionar(req.body)
    res.status(201).json(resposta).end()
    } catch (error) {
        console.error("Erro ao adicionar produto:", error)
        res.status(405).json({ error: "Confira se nenhuma informação está duplicada, incorreta ou inválida" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await produtosmodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao listar os produtos:", error)
        res.status(500).json({ error: "Erro ao conectar com o banco de dados" }).end()
    }
}

const buscar = async (req, res) => {
    try {
        const { nome } = req.params;
        const resultado = await produtosmodel.buscar(nome);
        res.status(200).json(resultado).end();
    } catch (error) {
        console.error("Erro ao buscar pelo produto:", error)
        res.status(404).json({ error: "Erro ao buscar pelo produto, verifique se o nome está correto ou se o produto realmente existe" }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await produtosmodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao excluir o produto:", error)
        res.status(405).json({ error: "Erro ao excluir o produto, verifique se o ID está correto ou se o produto realmente existe" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await produtosmodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao editar as informações do produto:", error)
        res.status(405).json({ error: "Erro ao editar as informações do produto, verifique se o ID está correto, se as informações são válidas ou se o produto realmente existe" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}