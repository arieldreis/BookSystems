import { connect as db } from '../config/connection.js';

async function deleteBook(req , res, next){
    try {
        const [result] = await db.execute(
            "DELETE FROM livros WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Livro não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Livro excluído!"
        });

    } catch (error) {
        next(error);
    }
}

export default deleteBook;