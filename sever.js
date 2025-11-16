import express from 'express';
import dotenv from 'dotenv';
import usersRoutes from './routes/userRoutes.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.get("/",(req, res) => {
    res.send("this end point is working");
});

app.use("/api", usersRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
