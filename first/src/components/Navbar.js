 
 
 
 
 import React from 'react'
 import './Stylesnavbar.css'; 
 import TVSLogo from '../images/TVSLogo.svg';
 import racingSVGresized from '../images/racingSVGresized.svg';
 import { Link } from 'react-router-dom'
 
 const Navbar = () => {
   return (
    <div>
        <nav class="home-navbar navbar navbar-expand-lg">
            <div class="container-fluid">
                <Link to='/'><img src={TVSLogo}/></Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <p class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Products</p>
                            <ul class="dropdown-menu">
                                <Link to="/motor"><li><p class="dropdown-item">Motorcycles</p></li></Link>
                                <Link to="/scooter"><li><p class="dropdown-item">Scooters</p></li></Link>
                                <Link to="/electric"><li><p class="dropdown-item">Electric</p></li></Link>
                                <li><p class="dropdown-item">Mopeds</p></li>
                                <li><p class="dropdown-item">Three Wheelers</p></li>
                                <li><p class="dropdown-item">Explore All Vehicles</p></li>
                                <Link to='/carts'><li><p class="dropdown-item">Booked Vehicles</p></li></Link>
                            </ul>
                        </li>
                        {/* <li>
                            <p class="nav-link">Services</p>
                        </li> */}
                        <li class="nav-item">
                            <p class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Shop</p>
                            <ul class="dropdown-menu">
                                <li><p class="dropdown-item">Accessories & Merchandise</p></li>
                                <li><p class="dropdown-item">TVS Genuiue Parts</p></li>
                                <li><p class="dropdown-item">Tru4oil</p></li>
                            </ul>
                        </li>
                        <li class="nav-item">
                            <p class="nav-link dropdown-toggle" data-bs-toggle="dropdown" >Company</p>
                            <ul class="dropdown-menu">
                                <li><p class="dropdown-item">About Us</p></li>
                                <li><p class="dropdown-item">Investors</p></li>
                                <li><p class="dropdown-item">Media</p></li>
                                <li><p class="dropdown-item">Sustainability</p></li>
                                <li><p class="dropdown-item">International</p></li>
                                <img src={racingSVGresized}/>
                            </ul>            
                        </li>
                        <Link to='/testride'><li><p class="nav-link">Test Ride</p></li></Link>
                        <Link to='/update'><li><p class="nav-link">Update</p></li></Link>
                        <Link to='/validate'><li><p class="nav-link">Validate</p></li></Link>
                        <Link to='/singlecrud'><li><p className='nav-link'>Single CRUD</p></li></Link>
                        <Link to='/crud'><li><p className='nav-link'>Carrer Application Form</p></li></Link>
                        <Link to='/register'><li><p className='nav-link'>Register</p></li></Link>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
   )
 }
 
 export default Navbar
 