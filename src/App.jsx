import React from 'react'
import Forms from './pages/Forms'
import {Routes, Route} from 'react-router-dom'
import Signin from './pages/Signin'
import Dashboard from './pages/Dashboard'
import BookingCalculator from './BookingCalculator'


const App = () => {
  return (
    <>
    <Routes>
      <Route path='/signup' element={<Forms/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/booking' element={<BookingCalculator/>}/>
    </Routes>
    </>
  )
}

export default App