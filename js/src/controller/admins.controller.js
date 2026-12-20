const adminsmodel = require("../model/admins.model")

const adicionar = async (req, res) => {
    try {
        const resposta = await adminsmodel.adicionar(req.body)
        res.status(201).json(resposta).end()
    } catch (error) {
        res.status(400).json({ error: "Confira se nenhuma informação está duplicada, incorreta e/ou inválida" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await adminsmodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(500).json({ error: "Erro ao conectar ao banco de dados" }).end()
    }
}

const buscar = async (req, res) => {
    try {
    const { nome } = req.params;
    const resultado = await adminsmodel.buscar(nome); 
    return res.json(resultado);
    } catch (error) {
        res.status(404).json({ error: "Esse admin não existe, ou as informações estão incorretas" }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await adminsmodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(404).json({ error: "Erro ao excluir admin, verifique se o ID está correto ou se ele realmente existe" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await adminsmodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(400).json({ error: "Erro ao editar admin, verifique se o ID está correto, se as informações são válidas ou se ele realmente existe" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}