import { connect as db } from '../config/connection.js';

async function createBook(req, res, next){
    try {
        const { titulo, autor, ano, genero } = req.body;

        if (!titulo || !autor) {
            return res.status(400).json({
                mensagem: "Título e autor são obrigatórios."
            });
        }

        const [result] = await db.execute(
            `INSERT INTO livros (titulo, autor, ano, genero)
            VALUES (?, ?, ?, ?)`,
            [titulo, autor, ano ?? null, genero ?? null]
        );

        return res.status(201).json({
            mensagem: "Livro cadastrado!",
            id: result.insertId
        });

    } catch (error) {
        next(error);
    }
};

export default createBook;
