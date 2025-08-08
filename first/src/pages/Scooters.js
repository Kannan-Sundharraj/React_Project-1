import React from 'react';
import scooter1 from '../images/scooter1.webp';
import scooter2 from '../images/scooter2.webp';
import scooter3 from '../images/scooter3.webp';
import scooter4 from '../images/scooter4.webp';
import { Link } from 'react-router-dom';
import scooterProducts from '../products/ScooterProducts'
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../Store/CartSlice/cartSlice';


const Scooters = () => {
    const cartProducts = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    const addItem= (vehicle) => {dispatch(addToCart(vehicle))};

  return (
    <div>
    {/* <!-- Vehicles --> */}
        <section class="scooter-vehicles mt-4 ms-5">
            <h5>DISCOVER YOUR RIDE</h5>
            <div class="vehicle-types">
                <h2>Scooters</h2>
                <hr class="underline2"/>
            </div>

            <div class="vehicles-card">
                <div class="container ms-0 me-0">
                    <div class="row mt-4 text-center">
                        {scooterProducts.map((vehicle) => (
                        <div class="col-lg-4 col-md-6 pt-3">
                            <div class="card pb-3 border border-primary">
                                <img src={vehicle.image} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">{vehicle.name}</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: {vehicle.engineCapacity}</p>
                                    <p class="card-text">Power: {vehicle.power}</p>
                                    <p class="card-text">Weight: {vehicle.weight}</p>
                                    <p class="card-text">{vehicle.price}</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1" onClick={()=>addItem(vehicle)}>Book Now</button>
                                <Link to='/testride'><button class="btn btn-primary">Test Ride</button></Link>
                                </div>
                            </div>
                        </div>
                        ))}
{/* 
                        <div class="col col-4">
                            <div class="card pb-3 border border-warning">
                                <img src={scooter2} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">TVS Jupiter 125</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 124.76 cc</p>
                                    <p class="card-text">Power: 6 kW @ 6500 rpm</p>
                                    <p class="card-text">Weight: 108 kgs</p>
                                    <p class="card-text">Starting at ₹ 80,740 /-</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1">Know More</button>
                                <button class="btn btn-primary">Test Ride</button>
                                </div>
                            </div>
                        </div>

                        <div class="col col-4">
                            <div class="card pb-3 border border-dark">
                                <img src={scooter3} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">TVS Ntorq</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 124.8 cc</p>
                                    <p class="card-text">Power: 7.5 kW @ 7000 rpm</p>
                                    <p class="card-text">Weight: 110 kgs</p>
                                    <p class="card-text">Starting at ₹87,542 /-</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1">Know More</button>
                                <button class="btn btn-primary">Test Ride</button>
                                </div>      
                            </div>
                        </div> */}
                    </div> 

                    {/* <div class="row mt-4 text-center">
                        <div class="col col-4">
                            <div class="card pb-3 border border-primary">
                                <img src={scooter4} height="250px" class="card-img-top"/>
                                <div class="card-body">
                                    <h5 class="card-title">TVS Zest 110</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 109.7 cc</p>
                                    <p class="card-text">Power: 5.75 kW @ 7500 rpm</p>
                                    <p class="card-text">Weight: 103 kgs</p>
                                    <p class="card-text">Starting at ₹76,226 /-</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary">Know More</button>
                                <button class="btn btn-primary">Test Ride</button>
                                </div>
                            </div>
                        </div>
                        
                    </div>  */}
                </div>
            </div>
            <Link to='/scooter'><p class="text-primary text-center pt-4 pb-4">View All Motorcycles</p></Link>
        </section>
        <hr></hr>
    </div>
  )
}

export default Scooters