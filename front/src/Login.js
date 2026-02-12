import {useState} from "react";

export default function Login(){

  const [user,setUser]=useState("");
  const [pass,setPass]=useState("");

  const login = async ()=>{

    const res = await fetch("http://localhost:3001/api/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({username:user,password:pass})
    });

    alert(await res.text());
  };

  return(
    <div>
      <h2>Login</h2>

      <input placeholder="user" onChange={e=>setUser(e.target.value)}/>
      <input placeholder="pass" onChange={e=>setPass(e.target.value)}/>
      <button onClick={login}>login</button>
    </div>
  )
}
