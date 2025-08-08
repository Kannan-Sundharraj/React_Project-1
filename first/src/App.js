import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import MotorCycles from './pages/Motorcycles';
import Scooters from './pages/Scooters';
import Electric from './pages/Electric';
import TestRide from './pages/Test-ride';
import CartItems from './products/CartItems';
import Update from './pages/Update'
import Edit from './pages/Edit';
import Validate from './pages/Validate';
import SingleCrud from './pages/SingleCrud';
import CRUD from './pages/CRUD';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {

   
  return (

    <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/motor' element={<MotorCycles/>}/>
          <Route path='/scooter' element={<Scooters/>}/>
          <Route path='/electric' element={<Electric/>}/>
          <Route path='/testride' element={<TestRide/>}/>
          <Route path='/carts' element={<CartItems/>}/>
          <Route path='/crud' element={<CRUD/>}/>
          <Route path='/update' element={<Update/>}/>
          <Route path='/edit/:id' element={<Edit/>}/>
          <Route path='/validate' element={<Validate/>}/>
          <Route path='/singlecrud' element={<SingleCrud/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
      <Footer/>
    </BrowserRouter>   

  );
}

export default App;
