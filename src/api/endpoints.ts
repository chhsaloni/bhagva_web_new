const APP_URL = "http://127.0.0.1:4000";

export const endpoints = {
    socialMedia: {
        getInstaPosts: `${APP_URL}/api/V1/landingPage/social/instagram/`,
        getFaceBookPosts: `${APP_URL}/api/V1/landingPage/social/facebook/`,
        getYouTubeVideos: `${APP_URL}/api/V1/landingPage/social/youtube/`,
    },
}