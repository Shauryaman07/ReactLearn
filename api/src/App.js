import { useEffect, useState } from "react";
import { getPosts, getRandomUser } from './API';
import './App.css';
import PostCard from "./component/PostCard";
import UserCard from "./component/UserCard";

function App() {
  // use state isliye use kara taki data ko store kar sake aur jab component render ho to data ko display kar sake
  const [data,setData] =  useState(null);
  // use effect isliye use kara taki jab component 1st time mount ho to data fetch ho jaye 

  const [userData,setUser] = useState(null);
  useEffect(()=>{ 
    getPosts().then((posts)=>setData(posts));
  },[])

  useEffect(()=>{
    getRandomUser().then((user)=>setUser(user.results[0]));
  },[])
  return (
    <div className="App">
      {userData && <UserCard data = {userData}/>} 
      {
      //ab isko display karne k liye ham props use krenge PostCard component me
      //PostCard component me title and body props pass karenge
      //PostCard component me title and body props ko access karenge
      //PostCard component me title and body props ko display karenge
      //PostCard component me title and body props ko display karne k liye map function use karenge
      data ? data.map((e)=><PostCard title ={e.title} body = {e.body}/>):<p>No data</p>
      } 
    </div>
  );
}

export default App;
