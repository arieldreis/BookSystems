import { connect as db } from '../config/connection.js';

async function updateBook(req, res, next){
    try {
        const { titulo, autor, ano, genero } = req.body;

        if (!titulo || !autor) {
            return res.status(400).json({
                mensagem: "Título e autor são obrigatórios."
            });
        }

        const [result] = await db.execute(
            `UPDATE livros
            SET titulo = ?, autor = ?, ano = ?, genero = ?
            WHERE id = ?`,
            [titulo, autor, ano ?? null, genero ?? null, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Livro não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Livro atualizado!"
        });

    } catch (error) {
        next(error);
    }
}

export default updateBook;
