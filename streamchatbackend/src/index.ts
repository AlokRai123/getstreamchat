import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { apikey } from './serverClient';

const app = express();
app.use(express.json());
app.use(cors({origin : '*'}));

app.get('/', (req,res) =>{

    res.json({
        message: "AI writing Assistant server is runing",
        apikey : apikey,
    });
});

const port = process.env.PORT || "";

app.listen(port ,() =>{
    console.log(`Server is runing at http://localhost:${port}`);
});