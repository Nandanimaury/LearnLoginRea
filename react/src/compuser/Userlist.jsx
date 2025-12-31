import React from 'react'

function Userlist({userArr}) {
  return (
    <div>
        {userArr.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
        <p>First user{}</p>
        <p>Unique user{}</p>
        <p>Last user{}</p>
    </div>
  )
}

export default Userlist