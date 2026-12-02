import express from 'express';
import dotenv from 'dotenv';
import livroRouter from './routes/bookRoutes.js';
import middlewareError from './middleware/errorMiddleware.js';
import { fileURLToPath } from 'node:url';
import path from 'path'

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extends: true }));
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url))});
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API de gerenciamento de livros funcionando!"
    });
});

app.use("/", livroRouter);

// TRATAMENTO DE ROTAS INEXISTENTES
app.use((req, res) => {
    res.status(404).json({
        mensagem: "Rota não encontrada."
    });
});
app.use(middlewareError);

// Encontrar os arquivos estáticos
app.use('/pages', express.static(
    path.join(__dirname, "public/pages")));

app.use('/style', express.static(
    path.join(__dirname, "public/style")
));

app.use('/scripts', express.static(
    path.join(__dirname, "public/scripts")
));

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

