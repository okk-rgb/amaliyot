import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Cards from './components/cards/Cards'
import Login from './components/login/Login'
import Forgotpassword from './components/forgotpassword/Forgotpassword'
import Verification from './components/verification/Verification'
import Resetpassword from './components/resetpassword/Resetpassword'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/cards' element={<Cards/>}/>
        <Route path='/password-fix' element={<Forgotpassword/>}/>
        <Route path='/email-verification' element={<Verification/>}/>
        <Route path='/reset-password' element={<Resetpassword/>}/>
      </Routes>
    </div>
  )
}

export default App
