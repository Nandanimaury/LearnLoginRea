import React, { useState } from 'react'

function Adduser({userArr,setuserArr}) {
    let [name,setName] = useState (''); 
    function handleUser() {
        setuserArr([...userArr,name])
        console.log([...userArr,name]);
        setName('');
        
    }
  return (
    <div>
        <input type="text" placeholder='Enter User Name' onChange={(user)=> setName(user.target.value)}/>
        <button onClick={handleUser}>Add User</button>
    </div>
  )
}

export default Adduser