
import './App.css';
import Header from './Header';
import { Route, Router ,Routes} from 'react-router-dom';
import Shop from './Shop';
import Category from './Category';
import Home from './Home';
import Product from './Product'
import Login from './Login';
import Register from './Register';
import Cart from './Cart';
import Likes from './Likes';

function App() {
  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/cato' element={<Category/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/addPro' element={<Product/>}/>
         <Route path='/login' element={<Login/>}/>
         <Route path='/register' element={<Register/>}/>
         <Route path='/cart' element={<Cart/>}/>
         <Route path='/likes' element={<Likes/>}/>
      </Routes>
   
    </div>
  );
}

export default App;