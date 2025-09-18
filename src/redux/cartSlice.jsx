import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    AddItem: (state, action) => {
      let existItem = state.find(item => item.id === action.payload.id)
      if (existItem) {
        return state.map(item => {
         return item.id===action.payload.id?{...item,quantity:item.quantity+1}:item
        })
      
      }
      else {
        state.push(action.payload);
      }
    },
    deleteItem: (state, action) => {
      
     return state.filter(item=>item.id!==(action.payload))
    }
    ,
    plusQuantity: (state, action)=>{
    
     let item=state.find(item => item.id === action.payload.id)
      if (item) {
        item.quantity += 1;
      }
    },
    minusQuantity: (state, action)=>{
      let item= state.find(item => item.id === action.payload.id)
      if (item.quantity > 1) {
        item.quantity -= 1;
      }
    }
  },
});
export const { AddItem,deleteItem,plusQuantity,minusQuantity} = cartSlice.actions;
export default cartSlice.reducer;
