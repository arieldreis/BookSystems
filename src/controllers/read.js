import { connect as db } from '../config/connection.js';

async function listBooks(req, res, next){
    try {
        const [livros] = await db.execute(
            "SELECT * FROM livros ORDER BY id DESC"
        );

        return res.status(200).json(livros);

    } catch (error) {
        next(error);
    }
}

export default listBooks;