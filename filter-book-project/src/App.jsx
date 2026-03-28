import './App.module.scss'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Vacancy from './pages/Vacancy/Vacancy'
import Basket from './pages/Basket/Basket'

function App() {
  

  return (
    <>
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/vacancy/:id' element={<Vacancy></Vacancy>}></Route>
          <Route path='/basket' element={<Basket></Basket>}></Route>
        </Routes>
    </>
  )
}

export default App;
