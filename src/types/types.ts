
// Types
export interface InstaPost {
    id: string;
    caption: string;
    media_type: string;
    media_url: string;
    permalink: string;
}
export interface FaceBookPosts {
    message: string;
    full_picture: string;
    permalink_url: string;
    created_time: string;
    id: string;
}
export interface YouTubeVideos {
    id: { videoId: string };
    snippet: {
        title: string;
        description: string;
        thumbnails: {
            medium: { url: string };
        };
    };

}
export interface SocialMediaState {
    instaPosts: InstaPost[];
    faceBookPosts: FaceBookPosts[];
    youTubeVideos: YouTubeVideos[];
    loading: boolean;
    error: string | null;
}

export interface Blog {
    id: number;
    title: string;
    excerpt: string;
    author: string;
    authorImage: string;
    date: string;
    readTime: string;
    banner: string;
    content: string;
    likes: number;
    related: Blog[];
}
