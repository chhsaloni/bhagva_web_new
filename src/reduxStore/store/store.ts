import { configureStore } from "@reduxjs/toolkit";
import socialMediaReducer from "src/reduxStore/slices/SocialMediaSlice"
import authReducer from "src/reduxStore/slices/authSlice"
export const store = configureStore({
    reducer: {
        socialMedia: socialMediaReducer,
        auth: authReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
