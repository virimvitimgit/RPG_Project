const con = require("../config/db")

const adicionar = async ({ nome, email, senha, cep }) => {
    try {
    const [resultado] = await con.query(
        "INSERT INTO usuario VALUES (DEFAULT, ?, ?, ?, ?)",
        [nome, email, senha, cep]
    )
    return {
        id: resultado.insertId,
        nome: nome,
        email: email,
        cep: cep
    }
} catch (error) {
    console.error("Erro ao adicionar usuário:", error)
    alert("Erro ao adicionar usuário")
}
}

const listar = async () => {
    try {
    const [resultado] = await con.query("SELECT id, nome, email, cep FROM usuario")

    return resultado
    } catch (error) {
        console.error("Erro ao listar os usuários:", error)
        alert("Erro ao listar os usuários")
    }
}

const buscar = async (nome) => {
    try {
        const [resultado] = await con.query(
            "SELECT id, nome, email FROM usuario WHERE nome LIKE CONCAT('%', ?, '%')",
        [nome]
    );

        return resultado;
    } catch (error) {
        console.error("Erro ao buscar pelo usuário:", error)
        alert("Erro ao buscar pelo usuário")
    }
}

const excluir = async (id) => {
    try {
        const [resultado] = await con.query("DELETE FROM usuario WHERE id = ?", [id])

        return resultado
    } catch (error) {
        console.error("Erro ao excluir o usuário:", error)
        alert("Erro ao excluir o usuário")
    }
}

const editar = async (dados, id) => {
    try {
        const [resultado] = await con.query("UPDATE usuario SET nome = ?, email = ?, cep = ?, senha = ? WHERE id = ?", [dados.nome, dados.email, dados.cep, dados.senha, id])
        
        return {
            id: id,
            nome: dados.nome,
            email: dados.email,
            cep: dados.cep
        }
    } catch (error) {
        console.error("Erro ao editar as informações do usuário:", error)
        alert("Erro ao editar as informações do usuário")
    }
}
module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}