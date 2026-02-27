import express from "express";
import dotenv from "dotenv";
import ollama from 'ollama'

dotenv.config();
const app= express();
const PORT= 4444;

//middleware
app.use(express.json());

app.post('/ask', async(req,res)=>{
    try {
        const {question}= req.body
        const response = await ollama.chat({
            model: 'llama3.1',
            messages: [{ role: 'user', content: question }],
        })
        res.json({answer: response})
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})