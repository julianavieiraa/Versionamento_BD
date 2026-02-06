import { Router } from 'express';
import produtoController from '../controllers/produto.controller.js';
const routes = Router();

routes.post('/produtos', produtoController.criar);
routes.get('/produtos', produtoController.listarTodos);
routes.get('/produtos/listarUm', produtoController.listarUm);

export default routes;