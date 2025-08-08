import { createSlice } from '@reduxjs/toolkit';

const storedinlocal=localStorage.getItem("cart")
const initialState = {
    cartItems : storedinlocal ? JSON.parse(storedinlocal) : []
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart : (state, action) => {
            const newItem = action.payload;            
            const existingItem = state.cartItems.find(items => items?.id == newItem.id)
            if (existingItem){
                existingItem.quantity += newItem.quantity
            } else{
                state.cartItems.push(newItem)
            }
            localStorage.setItem("cart",JSON.stringify(state.cartItems))
        },

        deleteCart : (state, action) => {
            const deleteItem = action.payload;
            state.cartItems = state.cartItems.filter((a)=> a?.id !== deleteItem?.id);
            localStorage.setItem("cart",JSON.stringify(state.cartItems))            
        },

        plusQuantity : (state, action) => {
            const addQuantity = action.payload;
            const plusItem = state.cartItems.find(items => items.id == addQuantity.id);
            plusItem.quantity++
        },

        minusQuantity : (state, action) => {
            const subQuantity = action.payload;
            const minusItem = state.cartItems.find(items => items.id == subQuantity.id);
            if (minusItem.quantity <= 1){
                minusItem.quantity = 1;
            }else{
                minusItem.quantity--
            }
        },
    }
})

export const {addToCart, deleteCart, plusQuantity, minusQuantity} = cartSlice.actions
export default cartSlice.reducer
