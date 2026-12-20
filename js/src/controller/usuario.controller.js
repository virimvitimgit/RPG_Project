const usuariomodel = require("../model/usuario.model")

const adicionar = async (req, res) => {
    try {
    const resposta = await usuariomodel.adicionar(req.body)
    res.status(201).json(resposta).end()
    } catch (error) {
        console.error("Erro ao adicionar usuário:", error)
        res.status(405).json({ error: "Confira se nenhuma informação está duplicada, incorreta ou inválida" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await usuariomodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao listar os usuários:", error)
        res.status(500).json({ error: "Erro ao conectar com o banco de dados" }).end()
    }
}

const buscar = async (req, res) => {
    try {
        const { nome } = req.params;
        const resultado = await usuariomodel.buscar(nome);
        res.status(200).json(resultado).end();
    } catch (error) {
        console.error("Erro ao buscar pelo usuário:", error)
        res.status(404).json({ error: "Erro ao buscar pelo usuário, verifique se o nome está correto ou se o usuário realmente existe" }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await usuariomodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao excluir o usuário:", error)
        res.status(405).json({ error: "Erro ao excluir o usuário, verifique se o ID está correto ou se o usuário realmente existe" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await usuariomodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(400).json({ error: "Erro ao editar usuário, verifique se o ID está correto, se as informações são válidas ou se ele realmente existe" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}