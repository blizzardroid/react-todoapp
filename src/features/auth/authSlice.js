import { createSlice , createAsyncThunk} from '@reduxjs/toolkit';
import authService from '../../services/authServices';

const initialState = {
    user:null,
    error:null,
    isAuthenticated:false,
    loading: false,
    token:localStorage.getItem('token')

};

export const registerUser = createAsyncThunk('auth/register',
    async (userData, thunkApi) => {
        try {
            const response = await authService.register(userData);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('expires', response.data.expires);
            return response;
        }catch (error){
            return thunkApi.rejectWithValue(error.response?.data || 'Errore di rete');
        }
    }
);

export const loginUser = createAsyncThunk('auth/login',
    async (userData, thunkApi) => {
        try {
            const response = await authService.login(userData);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('expires', response.data.expires);
            return response;
        }catch (error){
            return thunkApi.rejectWithValue(error.response?.data || 'Errore di rete');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
            state.expiresAt = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('token')
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.user = action.payload.data.user;
                state.token = action.payload.data.token;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isAuthenticated = false;
                state.error = action.payload?.message || 'Errore di registrazione (React)';
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.user = action.payload.data.user;
                state.token = action.payload.data.token;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isAuthenticated = false;
                state.error = action.payload?.message || 'Errore di login';
            })
        ;
    }
});

export default authSlice.reducer;

export const {logout} = authSlice.actions;
