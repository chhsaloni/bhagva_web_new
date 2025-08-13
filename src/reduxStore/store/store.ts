import { configureStore } from "@reduxjs/toolkit";
import socialMediaReducer from "src/reduxStore/slices/SocialMediaSlice"
export const store = configureStore({
    reducer: {
        socialMedia: socialMediaReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
