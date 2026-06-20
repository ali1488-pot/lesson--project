import { BrowserRouter, Router, Route } from 'react-router-dom'
import Navbar from'./components/Navbar'

import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'

import './styles.css'

function App() {
 

  return (
    <BrowserRouter>
    <Navbar />

    <Routes>
         <Route path="/" element={<Home />}/>
         <Route path="/shop" element={<Shop />}/>
        <Route path="/product" element={<Product />}/>

    </Routes>
    </BrowserRouter>
    
  )
}

export default App 