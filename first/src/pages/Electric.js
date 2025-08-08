
import React from 'react';
import electric1 from '../images/electric1.webp';
import electric2 from '../images/electric2.webp';
import { Link } from 'react-router-dom';
import electricProducts from '../products/ElectricProducts';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../Store/CartSlice/cartSlice';

const Electric = () => {
    const cartProducts = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    const addItem = (product) => {dispatch(addToCart(product))};

  return (
    <div>
           {/* <!-- Vehicles --> */}
        <section class="electric-vehicles mt-4 ms-5">
            <h5>DISCOVER YOUR RIDE</h5>
            <div class="vehicle-types">
                <h2>Electric</h2>
                <hr class="underline2"/>
            </div>

            <div class="vehicles-card">
                <div class="container ms-0 me-0">
                    <div class="row mt-4 text-center">
                        {electricProducts.map((product) =>(
                        <div class="col-lg-4 col-md-6 pt-3">
                            <div class="card pb-3 border border-primary">
                                <img src={product.image} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">{product.name}</h5>
                                    <hr/>
                                    <p class="card-text">IDC Range: {product.IDCRange}</p>
                                    <p class="card-text">Battery Size: {product.batterySize}</p>
                                    <p class="card-text">Top Speed: {product.topSpeed}</p>
                                    <p class="card-text">{product.price}</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1" onClick={() => addItem(product)}>Book Now</button>
                                <Link to='/testride'><button class="btn btn-primary">Test Ride</button></Link>
                                </div>
                            </div>
                        </div>
                        ))}

                        {/* <div class="col col-4">
                            <div class="card pb-3 border border-warning">
                                <img src={electric2} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">TVS X</h5>
                                    <hr/>
                                    <p class="card-text">IDC Range: 140 km</p>
                                    <p class="card-text">Battery Size: 3.8 kW</p>
                                    <p class="card-text">Top Speed: 105 km/h</p>
                                    <p class="card-text">Starting at ₹ 2,49,990 /-</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1">Know More</button>
                                <button class="btn btn-primary">Test Ride</button>
                                </div>
                            </div>
                        </div> */}
                    </div> 
                </div>
            </div>
            <Link to='/electric'><p class="text-primary text-center pt-4 pb-4">View All Motorcycles</p></Link>
        </section>
        <hr></hr>
    </div>
  )
}

export default Electric