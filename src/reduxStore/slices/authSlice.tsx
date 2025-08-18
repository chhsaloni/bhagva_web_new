import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    isAuthenticated: boolean;
    user: { phone?: string } | null;
    isLoginOpen: boolean;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    isLoginOpen: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ phone: string }>) => {
            state.isAuthenticated = true;
            state.user = { phone: action.payload.phone };
            state.isLoginOpen = false;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        },
        openLogin: (state) => {
            state.isLoginOpen = true;
        },
        closeLogin: (state) => {
            state.isLoginOpen = false;
        },
    },
});

export const { login, logout, openLogin, closeLogin } = authSlice.actions;
export default authSlice.reducer;
