import dotenv from 'dotenv';
dotenv.config();
import './config/db'; // Initialize DB connection
import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
