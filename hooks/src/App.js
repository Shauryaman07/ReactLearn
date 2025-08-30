import React ,{useState,useRef,useEffect} from 'react'
import {getPosts} from './api';
const App = () => {
  
  
  const [data,setData] = useState([]);
  useEffect(()=>{
    getPosts().then((data)=>setData(data));

  },[]);
  return (
    <div>
      {
        data.map((e) =>(
          <div className ='Posts' >

            <h1>{e.id}</h1>
            <h2>{e.title}</h2>
            <p>{e.body}</p>
            
          </div>
        ))
      }
    </div>
  )
}

export default App
