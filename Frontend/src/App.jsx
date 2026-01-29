import { useEffect, useState } from "react";
import "./App.css";
import axios from 'axios';

function App() {
  const [jokes, setJokes] = useState([]);
  useEffect(()=>{
    axios.get("/api/jokes").then((response)=>{
      setJokes(response.data);
    })
    .catch((error)=>{
      console.log(error)
    })
  })
  return (
    <>
      <h1 className="bg-blue-500">Hello world</h1>

      {jokes.map((joke) => (
        <div key={joke.id}>
          <h1>Joke Number {joke.id}</h1>
          <h2>{joke.type}</h2>
          <p>{joke.setup}</p>
        </div>
      ))}
    </>
  );
}

export default App;
