import { connect as db } from '../config/connection.js';

async function findId(req, res, next){
    const id = req.params.id;
    try {
        const [livros] = await db.execute(
            "SELECT * FROM livros WHERE id = ?",
            [id]
        );

        if (livros.length === 0) {
            return res.status(404).json({
                mensagem: "Livro não encontrado."
            });
        }

        return res.status(200).json(livros[0]);

    } catch (error) {
        next(error);
    }
}

export default findId;