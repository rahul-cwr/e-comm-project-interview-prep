import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name:"cart",
    initialState: {
        items:[]
    },
    reducers:{
        /**
         * Add item to cart
         * if item already exists, increase quantity, increase total amount
         * 
         */
        addItemTocart: (state,action) => {
            // console.log("Adding item to cart");
            // console.log(action);
            //logic
            let newItem = action.payload;
            const existingItem = state.items.find(item => item.id === newItem.id);
            if(existingItem){
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            }else{
                state.items.push({
                    id: newItem.id,
                    title: newItem.title,
                    price: newItem.price,
                    quantity: 1,
                    totalPrice: newItem.price
                });

            }

        },
        updateQuantity: (state, action) => {
           const {productId,quanity} = action.payload;
              const existingItem = state.items.find(item => item.id === productId);
              if(existingItem && quanity > 0){
                existingItem.quantity = quanity;
                existingItem.totalPrice = existingItem.price * quanity;
              }else{
                console.warn(`Item with id ${productId} not found in cart.`);
              }
    },
    removeItem: (state, action) => {  
        const itemId = action.payload;
        console.log("Removing item from cart", itemId);
        const existingItem = state.items.findIndex(item => item.id === itemId);
        console.log({existingItem});
        if(existingItem !== -1){
            let remainingItem = [];
            for(let i=0;i<state.items.length;i++){
                if(state.items[i].id !== itemId){
                    remainingItem.push(state.items[i]);
                }
            }
            console.log({remainingItem});
            state.items = remainingItem;
        }
    }    
}
});
export const {addItemTocart,updateQuantity,removeItem} = cartSlice.actions;
export default cartSlice.reducer;