import prisma from "../models/prisma.client.js";

const produtoController = {
    criar: async (req, res) => {
        try {
            const { nome, preco } = req.body;
            const result = await prisma.produtos.create({
                data: { nome, preco }
            });

            console.log(result);
            res.status(201).json({ message: 'Produto inserido com sucesso!' });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },
    listarTodos: async (req, res) => {
        try {
            const result = await prisma.produtos.findMany();

            res.status(200).json({ data: result })

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },
    listarUm: async (req, res) => {
        const { productId } = req.query;
        try {
            const result = await prisma.produtos.findUnique({
                where: {
                    id: productId
                }
            });

            res.status(200).json({ data: result })

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    }

}

export default produtoController;