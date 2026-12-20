const Fichasmodel = require("../model/Fichas.model")

const adicionar = async (req, res) => {
    try {
    const resposta = await Fichasmodel.adicionar(req.body)
    res.status(201).json(resposta).end()
    } catch (error) {
        console.error("Erro ao adicionar ficha:", error)
        res.status(405).json({ error: "Confira se nenhuma informação está duplicada, incorreta ou inválida" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await Fichasmodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao listar as fichas:", error)
        res.status(500).json({ error: "Erro ao conectar com o banco de dados" }).end()
    }
}

const buscar = async (req, res) => {
    try {
        const { nome } = req.params;
        const resultado = await Fichasmodel.buscar(nome);
        res.status(200).json(resultado).end();
    } catch (error) {
        console.error("Erro ao buscar pela ficha:", error)
        res.status(404).json({ error: "Erro ao buscar pela ficha, verifique se o nome está correto ou se a ficha realmente existe" }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await Fichasmodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao excluir a ficha:", error)
        res.status(405).json({ error: "Erro ao excluir a ficha, verifique se o ID está correto ou se a ficha realmente existe" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await Fichasmodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao editar as informações da ficha:", error)
        res.status(405).json({ error: "Erro ao editar as informações da ficha, verifique se o ID está correto, se as informações são válidas ou se a ficha realmente existe" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}