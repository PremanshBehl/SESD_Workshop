import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import studentRoutes from './routes/studentRoutes';

class App {
    public app: Application;

    constructor() {
        this.app = express();
        this.config();
        this.routes();
    }

    private config(): void {
        this.app.use(cors());
        this.app.use(bodyParser.json());
        this.app.use(bodyParser.urlencoded({ extended: true }));
    }

    private routes(): void {
        this.app.get('/', (req: Request, res: Response) => {
            res.status(200).send('Welcome to Student Management System API');
        });

        this.app.use('/api/v1/students', studentRoutes);
    }
}

export default new App().app;
