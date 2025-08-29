import './App.css'
import { BrowserRouter , Route, Routes } from 'react-router-dom';
import { NavBar } from './components/NavBar.jsx'
import ProductList from './components/ProductList.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import Home from './pages/Home.jsx'

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/products' element={<ProductList />} />
            <Route path='/productsdetails/:id' element={<ProductDetails />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
