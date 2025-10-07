import { Home } from '@mui/icons-material'
import React from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { Container } from '@mui/system'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Container sx={{p:1, mt:10}}>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
            
          </Routes>
        </Container>
      </BrowserRouter>
    </div>
  )
}

export default App