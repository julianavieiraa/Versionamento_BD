import express from 'express';
import routes from './routes/produto.routes.js';
import 'dotenv/config';

const app = express();

app.use(express.json());

app.use('/', routes);

app.listen(process.env.SERVER_PORT, () => {
    console.log(`Serivodr rodando na porta http://localhost:${process.env.SERVER_PORT}`);

});