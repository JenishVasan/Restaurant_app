import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../utils/api";

export const addFood = createAsyncThunk('food/addFood', async (data, { rejectWithValue }) => {
    try {
        const res = await api.post('/foods', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})

export const updateFood = createAsyncThunk('food/updateFood', async ({ id, data }, { rejectWithValue }) => {
    try {
        const res = await api.put(`/foods/${id}`, data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})

export const deleteFood = createAsyncThunk('food/deleteFood', async (id, { rejectWithValue }) => {
    try {
        const res = await api.delete(`/foods/${id}`);
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})

export const getFood = createAsyncThunk('food/getFood', async (_, { rejectWithValue }) => {
    try {
        const res = await api.get('/foods');
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})

const isPending = (state, action) => {
    state.isLoading = true;
    state.isError = false;
}

const isAddFoodFulfilled = (state, action) => {
    state.isLoading = false;
    state.isError = false;
    state.menu = action.payload;
}

const isRejected = (state, action) => {
    state.isLoading = false;
    state.isError = true;
}

const initialState = {
    isLoading: false,
    isError: false,
    menu: null,
    token: null,
    allmenus: null,
    localAvailability: {},
}

const addMenuReducer = createSlice({
    name: "food",
    initialState,
    reducers: {
            setLocalAvailability: (state, action) => {
            const { id, available } = action.payload;
            if (id) {
                if (!state.localAvailability) state.localAvailability = {};
                state.localAvailability[id] = available;
                
                // Also update immediately in allmenus so no reload is needed
                if (Array.isArray(state.allmenus)) {
                    const menuIndex = state.allmenus.findIndex(m => (m._id || m.id) === id);
                    if (menuIndex !== -1) {
                        state.allmenus[menuIndex].available = available;
                    }
                }
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(addFood.pending, isPending)
            .addCase(addFood.fulfilled, isAddFoodFulfilled)
            .addCase(addFood.rejected, isRejected)
            .addCase(getFood.pending, isPending)
            .addCase(getFood.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isError = false;
                const fetchedMenus = action.payload?.data || action.payload;
                
                if (Array.isArray(fetchedMenus)) {
                    state.allmenus = fetchedMenus.map(menu => {
                        const menuId = menu._id || menu.id;
                        if (state.localAvailability && state.localAvailability[menuId] !== undefined) {
                            return { ...menu, available: state.localAvailability[menuId] };
                        }
                        return menu;
                    });
                } else {
                    state.allmenus = fetchedMenus;
                }
            })
            .addCase(getFood.rejected, isRejected)
            .addCase(updateFood.pending, isPending)
            .addCase(updateFood.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isError = false;
            })
            .addCase(updateFood.rejected, isRejected)
            .addCase(deleteFood.pending, isPending)
            .addCase(deleteFood.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isError = false;
            })
            .addCase(deleteFood.rejected, isRejected);
    }
})

export const { setLocalAvailability } = addMenuReducer.actions;
export default addMenuReducer.reducer; 