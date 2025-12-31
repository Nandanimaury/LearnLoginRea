import React, { useState } from 'react'
// import "./Login.css"


function Login() {
    const [name , setName] = useState("");
    const [mail , setGamil] = useState("");
    function submit(e) {
        e.preventDefault(); 
        alert('form submited')
    }
  return (
    <div>
    <h1>Login</h1>
    <form>
        <input type="text" placeholder='Name' onChange={(e)=> setName(e.target.value)}/>
        <br />
        <input type="email" placeholder='Email' onChange={(e)=> setGamil(e.target.value)}/>
         <br />
        <input type="password" placeholder='password'/>
         <br />
        <button onSubmit={submit}>Login</button>
    </form>
  <h1>Hi {name}</h1>
  <h1>Gamil:{mail}</h1>
    </div>
  )
}

export default Login