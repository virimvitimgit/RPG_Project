const con = require("../config/db")

const adicionar = async ({ nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro }) => {
    try {
    const [resultado] = await con.query(
        "INSERT INTO produtos VALUES (Default, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, Default)",
        [nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro]
    )
    return {
    id: resultado.insertId,
    nome: nome,
    categoria: categoria,
    descricao: descricao,
    marca: marca,
    preco: preco,
    quantidade: quantidade,
    img_url: img_url,
    data_lancamento: data_lancamento,
    condicao: condicao,
    destaque: destaque
    }
} catch (error) {
    console.error("Erro ao adicionar o produto:", error)
    alert("Erro ao adicionar o produto")
}
}

const listar = async () => {
    try {
        const [resultado] = await con.query("SELECT id, nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque FROM produtos")
        return resultado
    } catch (error) {
        console.error("Erro ao listar os produtos:", error)
        alert("Erro ao listar os produtos")
    }
}

const buscar = async (nome) => {
    try {
        const [resultado] = await con.query(
            "SELECT id, nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque FROM produtos WHERE nome LIKE CONCAT('%', ?, '%')",
            [nome]
        )
        return resultado
    } catch (error) {
        console.error("Erro ao buscar pelo produto:", error)
        alert("Erro ao buscar pelo produto")
    }
}

const excluir = async (id) => {
    try {
        const [resultado] = await con.query("DELETE FROM produtos WHERE id = ?", [id])
        return resultado
    } catch (error) {
        console.error("Erro ao excluir o produto:", error)
        alert("Erro ao excluir o produto")
    }
}

const editar = async (dados, id) => {
    try {
        const [resultado] = await con.query("UPDATE produtos SET ? WHERE id = ?", [dados, id])

        return {
            id: id,
            nome: dados.nome,
            categoria: dados.categoria,
            descricao: dados.descricao,
            marca: dados.marca,
            preco: dados.preco,
            quantidade: dados.quantidade,
            img_url: dados.img_url,
            data_lancamento: dados.data_lancamento,
            condicao: dados.condicao,
            destaque: dados.destaque
        }
    } catch (error) {
        console.error("Erro ao editar o produto:", error)
        alert("Erro ao editar o produto")
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}