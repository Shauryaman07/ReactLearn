
import './App.css';
import { useEffect, useState } from "react";
import {getPosts} from './api';
function App() {
  const [data,setData] = useState([]);
  useEffect(()=>{
    getPosts().then((data)=>setData(data));
  },[]);
  
  return(
    <div className="App">
      {data.map((e)=> (
        <div className="post">
      <h1>{e.postId}</h1>
      <h2>{e.id}</h2>
      <p>{e.name}</p>
      </div>
      ))}
      
      </div>
    );
  
}

export default App;
