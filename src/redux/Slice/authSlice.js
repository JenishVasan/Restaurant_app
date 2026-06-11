import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../utils/api";

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
    try {
        const res = await api.post('auth/register', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})

export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
    try {
        const res = await api.get('/auth/me');
        return res.data;
    } catch (err) {
        console.error(err);
        return rejectWithValue(err.response?.data || err.message);
    }
})


export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
    try {
        const res = await api.post('auth/login', data);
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

const isRegisterFulfilled = (state, action) => {
    state.isLoading = false;
}

const isLoginFulfilled = (state, action) => {
    state.isLoading = false;
    state.users = action.payload;     
    const token = action.payload?.data?.token || action.payload?.token;
    state.token = token;
    if (token) {
        localStorage.setItem('token', token);
    }
}

const isRejected = (state, action) => {
    state.isError = true;
    state.isLoading = false;
}

const initialState={
    isError: false,
    isLoading: false,
    users: null,
    token: null,
    hasLocalProfileEdits: false,
};

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        logout: (state) => {
            state.users = null;
            state.token = null;
            state.isError = false;
            state.isLoading = false;
            state.hasLocalProfileEdits = false;
            localStorage.removeItem('token');
            localStorage.removeItem('persist:zomato');
        },
        updateProfileLocal: (state, action) => {
            if (state.users && state.users.data) {
                const { name, email, phone, address, imageBase64 } = action.payload;
                if (name) state.users.data.name = name;
                if (email) state.users.data.email = email;
                if (phone) state.users.data.phone = phone;
                if (address) state.users.data.address = address;
                if (imageBase64) state.users.data.image = imageBase64;
                state.hasLocalProfileEdits = true;
            }
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(register.pending, isPending)
            .addCase(register.fulfilled, isRegisterFulfilled)
            .addCase(register.rejected, isRejected)
            .addCase(login.pending, isPending)
            .addCase(login.fulfilled, isLoginFulfilled)
            .addCase(login.rejected, isRejected)
            .addCase(getMe.pending, isPending)
            .addCase(getMe.fulfilled, (state, action) => {
                state.isLoading = false;
                if (!state.hasLocalProfileEdits) {
                    state.users = action.payload;
                } else {
                    // Merge local edits into fetched data
                    state.users = {
                        ...action.payload,
                        data: {
                            ...action.payload.data,
                            name: state.users?.data?.name || action.payload.data.name,
                            email: state.users?.data?.email || action.payload.data.email,
                            phone: state.users?.data?.phone || action.payload.data.phone,
                            address: state.users?.data?.address || action.payload.data.address,
                            image: state.users?.data?.image || action.payload.data.image,
                        }
                    };
                }
                const token = action.payload?.data?.token || action.payload?.token;
                if (token) {
                    state.token = token;
                    localStorage.setItem('token', token);
                }
            })
            .addCase(getMe.rejected, isRejected);
    }
});

export const { logout, updateProfileLocal } = authSlice.actions;
export default authSlice.reducer;