import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import instance from "src/api/axiosInstance";
import { endpoints } from "src/api/endpoints";
import { SocialMediaState, InstaPost, FaceBookPosts, YouTubeVideos } from "src/types/types";
const initialState: SocialMediaState = {
    instaPosts: [],
    faceBookPosts: [],
    youTubeVideos: [],
    loading: false,
    error: null,
};

export const fetchInstaPosts = createAsyncThunk<InstaPost[], void, { rejectValue: string }>("socialMedia/fetchInstaPosts", async (_, { rejectWithValue }) => {
    try {
        const response = await instance.get(endpoints.socialMedia.getInstaPosts);
        return response.data.data as InstaPost[];
    } catch (error: unknown) {
        if (error instanceof Error) {
            return rejectWithValue(error.message);
        }
        return rejectWithValue("Network Error");
    }
})
// getFaceBookPosts
export const fetchFaceBookPosts = createAsyncThunk<FaceBookPosts[], void, { rejectValue: string }>("socialMedia/fetchFaceBookPosts", async (_, { rejectWithValue }) => {
    try {
        const response = await instance.get(endpoints.socialMedia.getFaceBookPosts);
        return response.data.data as FaceBookPosts[];
    } catch (error: unknown) {
        if (error instanceof Error) {
            return rejectWithValue(error.message);
        }
        return rejectWithValue("Network Error");
    }
})
// getYouTubeVideos
export const fetchYouTubeVideos = createAsyncThunk<YouTubeVideos[], void, { rejectValue: string }>("socialMedia/fetchYouTubeVideos", async (_, { rejectWithValue }) => {
    try {
        const response = await instance.get(endpoints.socialMedia.getYouTubeVideos);
        return response.data.data as YouTubeVideos[];
    } catch (error: unknown) {
        if (error instanceof Error) {
            return rejectWithValue(error.message);
        }
        return rejectWithValue("Network Error");
    }
})

// Slice
const socialMediaSlice = createSlice({
    name: "socialMedia",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchInstaPosts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInstaPosts.fulfilled, (state, action: PayloadAction<InstaPost[]>) => {
                state.loading = false;
                state.instaPosts = action.payload;
            })
            .addCase(fetchInstaPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })
            //facebook 
            .addCase(fetchFaceBookPosts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchFaceBookPosts.fulfilled, (state, action: PayloadAction<FaceBookPosts[]>) => {
                state.loading = false;
                state.faceBookPosts = action.payload;
            })
            .addCase(fetchFaceBookPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })
            //You Tube 
            .addCase(fetchYouTubeVideos.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchYouTubeVideos.fulfilled, (state, action: PayloadAction<YouTubeVideos[]>) => {
                state.loading = false;
                state.youTubeVideos = action.payload;
            })
            .addCase(fetchYouTubeVideos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })

    },
});

export default socialMediaSlice.reducer;
