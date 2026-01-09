import React from 'react'

const Login = ({ setToken }) => {
  const login = async () => {
    const response = await fetch('https://fakestoreapi.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Amie',
        password: 'a1234'
      })
    })

    const data = await response.json()
    setToken(data.token)
  }

  return <button onClick={login}>Login</button>
}


export default login;
