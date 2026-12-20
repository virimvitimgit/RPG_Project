const con = require("../config/db")

const adicionar = async ({ nome_character, nome_player, historia, descricao, san, pv, pr, pe, sequencia, img_url, data_cadastro, condicao }) => {
    try {
    const [resultado] = await con.query(
        "INSERT INTO fichas VALUES (Default, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [nome_character, nome_player, historia, descricao, san, pv, pr, pe, sequencia, img_url, data_cadastro, condicao]
    )
    return {
    id: resultado.insertId,
    nome_character: nome_character,
    nome_player: nome_player,
    historia: historia,
    descricao: descricao,
    san: san,
    pv: pv,
    pr: pr,
    pe: pe,
    sequencia: sequencia,
    img_url: img_url,
    data_cadastro: data_cadastro,
    condicao: condicao
    }
} catch (error) {
    console.error("Erro ao adicionar a ficha:", error)
    alert("Erro ao adicionar a ficha")
}
}

const listar = async () => {
    try {
        const [resultado] = await con.query("SELECT id, nome_character, nome_player, historia, descricao, san, pv, pr, pe, sequencia, img_url, data_cadastro, condicao FROM fichas")
        return resultado
    } catch (error) {
        console.error("Erro ao listar as fichas:", error)
        alert("Erro ao listar as fichas")
    }
}

const buscar = async (nome) => {
    try {
        const [resultado] = await con.query(
            "SELECT id, nome_character, nome_player, historia, descricao, san, pv, pr, pe, sequencia, img_url, data_cadastro, condicao FROM fichas WHERE nome_character LIKE CONCAT('%', ?, '%')",
            [nome]
        )
        return resultado
    } catch (error) {
        console.error("Erro ao buscar pela ficha:", error)
        alert("Erro ao buscar pela ficha")
    }
}

const excluir = async (id) => {
    try {
        const [resultado] = await con.query("DELETE FROM fichas WHERE id = ?", [id])
        
        return {
            id: id,
            message: "Ficha excluída com sucesso"
        }
    } catch (error) {
        console.error("Erro ao excluir a ficha:", error)
        alert("Erro ao excluir a ficha")
    }
}

const editar = async (dados, id) => {
    try {
        const [resultado] = await con.query("UPDATE fichas SET ? WHERE id = ?", [dados, id])

        return {
            id: id,
            nome_character: dados.nome_character,
            nome_player: dados.nome_player,
            historia: dados.historia,
            descricao: dados.descricao,
            san: dados.san,
            pv: dados.pv,
            pr: dados.pr,
            pe: dados.pe,
            sequencia: dados.sequencia,
            img_url: dados.img_url,
            data_cadastro: dados.data_cadastro,
            condicao: dados.condicao
        }
    } catch (error) {
        console.error("Erro ao editar a ficha:", error)
        alert("Erro ao editar a ficha")
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}