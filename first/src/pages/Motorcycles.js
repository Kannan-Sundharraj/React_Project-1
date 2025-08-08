import React from 'react';
import { Link } from 'react-router-dom';
import motorProducts from '../products/MotorProducts';
import { useSelector, useDispatch} from 'react-redux';
import { addToCart } from '../Store/CartSlice/cartSlice';


const MotorCycles = () => {

    const cartProducts = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    const addItem= (item) => {dispatch(addToCart(item))};
    
  return (
    <div>
    {/* <!-- Vehicles --> */}
        <section class="motor-vehicles mt-4 ms-5">
            <h5>DISCOVER YOUR RIDE</h5>
            <div class="vehicle-types">
                <h2>Motorcycles</h2>                
                <hr class="underline2"/>
            </div>

            <div class="vehicles-card">
                <div class="container ms-0 me-0">
                    <div class="row mt-4 text-center">
                        {motorProducts.map((item) => (
                        <div class="col-lg-4 col-md-6 pt-3">
                            <div class="card pb-3 border border-primary">
                                <img src={item.image} height="250px" class="card-img-top" alt="..."/>
                                <div class="card-body">
                                    <h5 class="card-title">{item.name}</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: {item.engineCapacity}</p>
                                    <p class="card-text">Power: {item.power}</p>
                                    <p class="card-text">Weight: {item.weight}</p>
                                    <p class="card-text">{item.price}</p>
                                </div>
                                <div>
                                <button class="btn btn-outline-primary me-1" onClick={()=>addItem(item)}>Book Now</button>
                                <Link to='/testride'><button class="btn btn-primary">Test Ride</button></Link>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div> 
                </div>
            </div>
            <Link to='/motor'><p class="text-primary text-center pt-4 pb-4">View All Motorcycles</p></Link>
        </section>
    <hr/>
    </div>
  )
}

export default MotorCycles