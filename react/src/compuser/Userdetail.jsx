import React from 'react'

const Userdetail = ({userArr}) => {
    const totalUser = userArr.length;
    const uniqueUser = new Set(userArr).size;
    const lastUser =  userArr[userArr.length - 1]  ;
  return (
    <div>                                                                          
    <h1>TotalUser:{totalUser}</h1>
    <h1>UniqueUser:{uniqueUser}</h1>
    <h1>lastUser:{lastUser}</h1>
    </div>
  )
}

export default Userdetail