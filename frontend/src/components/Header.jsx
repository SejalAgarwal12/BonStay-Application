import React from 'react'
import { useAuth } from '../context/AuthContext'

function Header() {
    const {authUser} = useAuth();
  return (
    <header className='text-center '>
        {authUser ? (
<h3>Hi {authUser.name}</h3>
        )  : (
            <></>
        )}
        
    </header>
  )
}

export default Header