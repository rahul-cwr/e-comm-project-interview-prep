import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (_, {rejectWithValue}) => {
        try {
            const response = await fetch("https://dummyjson.com/products"); 
            const data = await response.json();
            return data.products;
        }
        catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const productSlice = createSlice({
    name:'products',
    initialState:{
        items:[],
        filteredItems:[],
        loading:false,
        error:null
    },
    reducers:{
        clearError: (state) => {
           state.error = null; 
        }
    },
    extraReducers:(builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.items = action.payload;
            state.filteredItems = action.payload;
        });
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    },

});

export const {clearError}= productSlice.actions;
export default productSlice.reducer;

