const { createSlice, current } = require("@reduxjs/toolkit");

const cart = createSlice({
  name: "Cart",
  initialState: {
    item: [],
  },
  reducers: {
    addItem: (state, action) => {
      // if wanted to see state
      console.log(current(state));
      // console.log(state) won't work
      state.item.push(action.payload);
    },
    deleteItem: (state, action) => {
      state.item.pop();
    },
    EmptyItem: (state, action) => {
      //if done
      // state = []; // to empty the state won't work as we are not actually mutating the state

      //state.item.length = 0; originalState = []

      // there is one more way to do it . by returning the empty state , whatever we return always replace the original state

      return { item: [] }; // originalState=[] if we return we need to return full state
    },
  },
});

export const { addItem, deleteItem, EmptyItem } = cart.actions;
export default cart.reducer;
