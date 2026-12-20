const con = require("../config/db")

const adicionar = async ({ nome, email, senha }) => {
    try {
    const [resultado] = await con.query(
        "INSERT INTO admins VALUES (DEFAULT, ?, ?, ?)",
        [nome, email, senha]
    )
    return {
        id: resultado.insertId,
        nome: nome,
        email: email
    }
}catch (error) {
    console.error("Erro ao adicionar administrador:", error)
    alert("Erro ao adicionar administrador")
}
}

const listar = async () => {
    try {
        const [resultado] = await con.query("SELECT id, nome, email FROM admins")
        return resultado
    } catch (error) {
        console.error("Erro ao listar os administradores:", error)
        alert("Erro ao listar os administradores")
    }
}

const buscar = async (nome) => {
    try {
        const [resultado] = await con.query(
            "SELECT id, nome, email FROM admins WHERE nome LIKE CONCAT('%', ?, '%')",
            [nome]
        );
        return resultado;
    } catch (error) {
        console.error("Erro ao buscar pelo administrador:", error)
        alert("Erro ao buscar pelo administrador")
    }
}

const excluir = async (id) => {
    try {
        const [resultado] = await con.query("DELETE FROM admins WHERE id = ?", [id])
        
        return {
            id: id,
            message: "Administrador excluído com sucesso"
        }
    } catch (error) {
        console.error("Erro ao excluir o administrador:", error)
        alert("Erro ao excluir o administrador")
    }
}

const editar = async (dados, id) => {
    try {
        const [resultado] = await con.query("UPDATE admins SET ? WHERE id = ?", [dados, id])
        
        return {
            id: id,
            nome: dados.nome,
            email: dados.email
        }
    } catch (error) {
        console.error("Erro ao editar o administrador:", error)
        alert("Erro ao editar o administrador")
    }
}
module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}