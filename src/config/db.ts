import mongoose from 'mongoose';

class Database {
    constructor() {
        this._connect();
    }

    _connect(): void {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/sesd-crud';

        mongoose
            .connect(mongoUri)
            .then(() => {
                console.log('Database connection successful');
            })
            .catch((err) => {
                console.error('Database connection error', err);
            });
    }
}

export default new Database();
