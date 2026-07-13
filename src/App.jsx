import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddCar from './components/AddCar'
import ViewAllCars from './components/ViewAllCars'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      
<Route path='/' element={<AddCar/>} />
<Route path='/view' element={<ViewAllCars/>} />

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App

