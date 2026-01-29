import 'dotenv/config'
import express from "express"
const app= express();

const port=process.env.PORT;
const newdata ={
    boss:"Harshal",
    worker:"NO i am alone"
}
const jokes=[
    {
      id: 1,
      type: "general",
      setup: "What do you call a factory that makes okay products?",
      punchline: "A satisfactory.",
    },
    {
      id: 2,
      type: "demo",
      setup: "What do you call a factory that makes okay products?",
      punchline: "A satisfactory.",
    },
    
]
app.get('/',(req,res)=>{
res.send("hello world")
})
app.get('/harshal',(req,res)=>{
res.json(newdata);
})
app.get('/api/jokes',(req,res)=>{
    res.send(jokes)
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});