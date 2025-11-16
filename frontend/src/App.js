import './App.css';
import Navbar from './Components/navbar/navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Product from './pages/product';
import LoginSignUp from './pages/LoginSignUp';
import Shop from './pages/Shop'
import Shopcategory from './pages/shopcategory';
import Cart from './pages/cart';
import Footer from './Components/Footer/Footer';
import clothing_banner from './Components/assets/img/babify banner1.jpg'
import care_banner from './Components/assets/img/babify banner2.jpg'
import fun_banner from './Components/assets/img/babify banner3.jpg'
import others_banner from './Components/assets/img/babies banner.jpg'

function App() {
  return (
    <div>
      
        <BrowserRouter>
          <Navbar/>
            <Routes>
              <Route path='/' element={<Shop/>}/>
              <Route path='/clothes' element={<Shopcategory banner ={clothing_banner} category="clothes"/>}/>
              <Route path='/baby care' element={<Shopcategory banner ={care_banner} category="care"/>}/>
              <Route path='/fun' element={<Shopcategory banner ={fun_banner} category="fun"/>}/>
              <Route path='/others' element={<Shopcategory banner ={others_banner} category="others"/>}/>
              <Route path='/product' element={<Product/>}>
                <Route path=':productId' element={<Product/>}/>
              </Route>
              <Route path='/cart' element={<Cart/>}/>
              <Route path='/login' element={<LoginSignUp/>}/>
            </Routes>
          
        </BrowserRouter>
        
        <Footer/>
    </div>
  );
}

export default App;
