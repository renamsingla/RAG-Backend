import express from "express";
import dotenv from "dotenv";
import ollama from 'ollama'
import fs from 'fs';

dotenv.config();
const app= express();
const PORT= 4444;

//middleware
app.use(express.json());

app.post('/ask', async(req,res)=>{
    try {
        const {question}= req.body
        const knowledge= fs.readFileSync('./knowledge.txt','utf-8') //providing grounded context
        const response = await ollama.chat({
            model: 'llama3.1',
            //message does not inject knowledge, it just influences tone and domain- System prompting
            messages: [{role: 'system', content:"Answer the question ONLY using the provided context."},
                { role: 'user', content:  `Context:\n${knowledge}\n\nQuestion:\n${question}` }
            ],
        })
        res.json({answer: response.message.content})
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})