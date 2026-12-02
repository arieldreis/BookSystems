function errorMiddleware(err, req, res, next) {
    console.error(err);
    res.status(500).json({
        mensagem: "Erro interno no servidor."
    });
}

export default errorMiddleware;