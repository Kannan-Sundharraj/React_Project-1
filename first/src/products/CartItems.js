import React from 'react'
import {deleteCart, plusQuantity, minusQuantity } from '../Store/CartSlice/cartSlice'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

const CartItems = () => {
  const dispatch = useDispatch();
  const carts = useSelector(state => state.cart.cartItems)
  
  const deleteItem=(i)=>{ dispatch(deleteCart(i));  }

  const actionPlusQuantity = (item) => {dispatch(plusQuantity(item)); }

  const actionMinusQuantity = (item) => {dispatch(minusQuantity(item)); }

  return (
    <div>
      <h2 className='ms-4 mt-5'>Your Vehicles</h2>
        <div className='container'>
          <div className='row'>
            {carts.map((item) => (
              <div class="col-lg-4 col-md-6 pt-3">
                  <div class="card pb-3 border border-primary">
                      <img src={item?.image} height="250px" class="card-img-top" alt="..."/>
                      <div class="card-body text-center">
                          <h5 class="card-title">{item?.name}</h5>
                          <hr/>
                          <p class="card-text">Engine Capacity: {item?.engineCapacity}</p>
                          <p class="card-text">Power: {item?.power}</p>
                          <p class="card-text">Weight: {item?.weight}</p>
                          <p class="card-text">{item?.price}</p>
                          <div className='d-flex justify-content-between' >
                          <button className='btn btn-info rounded-circle' onClick={() => actionMinusQuantity(item) }>-</button>
                          <h5>{item?.quantity}</h5>
                          <button className='btn btn-info rounded-circle' onClick={() => actionPlusQuantity(item)}>+</button>
                          </div>
                          <button className='btn btn-danger mt-4' onClick={()=>deleteItem(item)}>Delete</button>
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
    </div>
  )
}

export default CartItems