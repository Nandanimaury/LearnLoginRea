import React, { useState } from 'react'
// import Login from './component/Login'
import Adduser from './compuser/Adduser'
import Userlist from './compuser/Userlist'
import Userdetail from './compuser/Userdetail'

function App() {
  let [userArr,setuserArr] =useState([]);
  return (
    <div>
      {/* <Login /> */}
      <Userdetail  userArr={userArr}/>
      <Adduser userArr={userArr} setuserArr={setuserArr}/>
      <Userlist userArr={userArr}/>

    </div>
  )
}

export default App