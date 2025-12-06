import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Name from './components/Name'
import Api from './components/Api'
import Product from './components/Product'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
    <Navbar/>
    <Routes>
      <Route path='/login' element={<Login/>} /> 
        <Route path='/' element={<Signup />} />
        <Route path='/State' element={<Statebasics />} />
        <Route path='/Count' element={<Counter />} />
        <Route path='/Name' element={<Name />} />
        <Route path='/Api' element={<Api />} />
        <Route path='/Product' element={<Product/>}/>
    </Routes>
      
      

    </>
  )
}

export default App
