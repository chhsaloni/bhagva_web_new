import React, { useEffect, useState } from "react";
import bhagvaLogo from "../../../assets/Bhagva_logo.png";

const tabs = ["Instagram", "Facebook", "YouTube"];

interface InstagramPost {
  id: string;
  media_type: string;
  media_url: string;
  permalink: string;
  caption?: string;
}
interface FacebookPost {
  id: string;
  message?: string;
  full_picture?: string;
  permalink_url: string;
  created_time: string;
}

interface YouTubeVideo {
  id: { videoId: string };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      medium: { url: string };
    };
  };
}

const IG_USER_ID = "17841401626862367";
// = import.meta.env.VITE_INSTAGRAM_ID ; // Replace with actual IG Business ID

const ACCESS_TOKEN_INSTA =
  "EAATd8T4GqA0BPIB5CvI08BnzSFxCZAyVlceDtRLsxFWFwZAOFlCjSmAR56unfGhl5Gd5qOZBDatHCMdLEgwUxlnJrmZBgFXPeZBLGXtc4vHGmYNu7panuhjYLWiQz6p7sEX8A3X4MoSSkwxTEVVlK7xGiJWfgFcDPHVQyHUTUFRXgpJj6FrI0XR5BqU61QcBEikzhuHE9OB6siuBC";
// = import.meta.env
//   .VITE_INSTAGRAM_ACCESS_TOKEN as string;

const FB_PAGE_ID = "415256701667709";
// = import.meta.env.VITE_FACEBOOK_PAGE_ID; // Replace with actual Facebook Page ID
const FB_PAGE_ACCESS_TOKEN =
  "EAAIbSlbA7JcBPDqP7xperHck6nS4PwKVRXfFng409Or9tZC8uBRDteDJPgWTArxiZBbDlnnW2EYOZAC5KqZAGOzxSxK1S8OoNJl6Nq4GfvRZC0hSWwd8HO9PC8g3mPApbnTDy8syPZAx4w7EuNZBTvQ4E3i5NzNU1fGuRKyrEAokyfwZBMeA890AXUPpyQ2wnF6wVlcfL4bIqBXaNR7WMupL";
// = import.meta.env
//   .VITE_FACEBOOK_ACCESS_TOKEN as string;

const YOUTUBE_API_KEY = "AIzaSyDo08hVnziNIGmB38MYKSnnaCkj61ewaI0";
// = import.meta.env.VITE_YOUTUBE_API_KEY as string;
const YOUTUBE_CHANNEL_ID = "UC02wOQwkjvz6PuNBho1EquA";
// = import.meta.env.VITE_YOUTUBE_CHANNEL_ID as string;
const SocialMediaFeed: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Instagram");
  const [instaPosts, setInstaPosts] = useState<InstagramPost[]>([]);
  const [fbPosts, setFbPosts] = useState<FacebookPost[]>([]);
  const [ytVideos, setYtVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  console.log("fbPosts", fbPosts);
  useEffect(() => {
    const fetchInstagramMedia = async () => {
      setLoading(true); // START LOADING
      try {
        // Step 1: Get list of media IDs
        const res = await fetch(
          `https://graph.facebook.com/v23.0/${IG_USER_ID}/media?access_token=${ACCESS_TOKEN_INSTA}`
        );
        const data = await res.json();

        if (data.error) {
          setError(data.error.message);
          setLoading(false);
          return;
        }

        // Step 2: For each media ID, get full details
        const mediaDetails: InstagramPost[] = await Promise.all(
          data.data.map(async (item: { id: string }) => {
            const detailRes = await fetch(
              `https://graph.facebook.com/v19.0/${item.id}?fields=id,caption,media_type,media_url,permalink&access_token=${ACCESS_TOKEN_INSTA}`
            );
            return await detailRes.json();
          })
        );

        setInstaPosts(mediaDetails);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch Instagram posts:", err);
        setError("Failed to fetch Instagram posts");
      } finally {
        setLoading(false); // END LOADING
      }
    };

    const fetchFacebookPosts = async () => {
      setLoading(true); // START LOADING
      try {
        const res = await fetch(
          `https://graph.facebook.com/v23.0/${FB_PAGE_ID}/posts?fields=message,full_picture,permalink_url,created_time&access_token=${FB_PAGE_ACCESS_TOKEN}`
        );
        const data = await res.json();
        console.log("facebook", data);

        if (data.error) {
          setError(data.error.message);
          setLoading(false);
          return;
        }

        setFbPosts(data.data); // Show only first post
      } catch (err) {
        console.error(err);
        setError("Failed to fetch Facebook posts");
      } finally {
        setLoading(false); // END LOADING
      }
    };

    const fetchYouTubeVideos = async () => {
      setLoading(true); // START LOADING
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${YOUTUBE_API_KEY}&channelId=${YOUTUBE_CHANNEL_ID}&part=snippet,id&order=date&maxResults=5`
        );
        const data = await res.json();

        if (data.error) {
          setError(data.error.message);
          setLoading(false);
          return;
        }

        setYtVideos(data.items);
        setError(null);
      } catch (err) {
        console.error("YouTube fetch error:", err);
        setError("Failed to fetch YouTube videos");
      } finally {
        setLoading(false); // END LOADING
      }
    };

    if (activeTab === "Instagram") {
      fetchInstagramMedia();
    } else if (activeTab === "Facebook") {
      fetchFacebookPosts();
    } else if (activeTab === "YouTube") {
      fetchYouTubeVideos();
    }
  }, [activeTab]);

  return (
    <div className="w-full max-w-3xl mx-auto  bg-white px-4 sm:px-0">
      <h2 className="text-xl sm:text-xl mb-4">Social Media Feed</h2>

      <div className="border-b border-gray-200 flex mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 font-medium transition ${
              activeTab === tab
                ? "border-b-2 border-orange-500 text-orange-600"
                : "text-gray-600"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {/* Loading Spinner */}
      {loading &&
        ((activeTab === "Instagram" && instaPosts.length === 0) ||
          (activeTab === "Facebook" && fbPosts.length === 0) ||
          (activeTab === "YouTube" && ytVideos.length === 0)) && (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-orange-500 border-solid"></div>
          </div>
        )}
      {/* Post Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {activeTab === "Instagram" &&
          instaPosts.slice(0, 1).map((post) => (
            <div
              key={post.id}
              className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm transition hover:shadow-md w-full sm:w-[347px]"
            >
              {/* Profile Header */}
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={bhagvaLogo}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-sm text-orange-700">
                    Bhagva
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>

              {/* Post Caption */}
              <p className="text-sm text-gray-800 mb-3 line-clamp-2">
                {post.caption}
              </p>

              {/* Media */}
              {(post.media_type === "IMAGE" ||
                post.media_type === "CAROUSEL_ALBUM") && (
                <img
                  src={post.media_url}
                  alt="Instagram"
                  className="w-full h-[147px]  sm:h-[147px]  rounded-xl mb-3 object-cover"
                />
              )}
              {post.media_type === "VIDEO" && (
                <video
                  controls
                  src={post.media_url}
                  className="w-full h-[147px] sm:h-[147px] rounded-xl mb-3 object-cover"
                />
              )}

              {/* Reactions */}
              <div className="flex items-center justify-between w-[190px] h-[28px] gap-4 mt-2 text-sm">
                <span className="flex items-center gap-1 text-red-500">
                  <span className="material-symbols-rounded text-lg">
                    favorite
                  </span>{" "}
                  10
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    chat_bubble
                  </span>{" "}
                  35
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    repeat
                  </span>{" "}
                  15
                </span>
              </div>
            </div>
          ))}
        {activeTab === "Facebook" &&
          fbPosts.slice(0, 1).map((post) => (
            <div
              key={post.id}
              className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm transition hover:shadow-md w-[347px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={bhagvaLogo}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-sm text-orange-700">
                    Bhagva
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>

              <p className="text-sm text-gray-800 mb-3 line-clamp-2">
                {post.message}
              </p>

              {post.full_picture && (
                <img
                  src={post.full_picture}
                  alt="Facebook"
                  className="w-full h-[147px] rounded-xl mb-3 object-cover"
                />
              )}

              <div className="flex items-center justify-between w-[190px] h-[28px] gap-4 mt-2">
                <span className="flex items-center gap-1 text-red-500">
                  <span className="material-symbols-rounded text-lg">
                    favorite
                  </span>{" "}
                  250
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    chat_bubble
                  </span>{" "}
                  25
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    repeat
                  </span>{" "}
                  17
                </span>
              </div>
            </div>
          ))}
        {activeTab === "YouTube" &&
          ytVideos.slice(0, 1).map((video) => (
            <div
              key={video.id.videoId}
              className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm transition hover:shadow-md w-[347px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={bhagvaLogo}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-sm text-orange-700">
                    Bhagva
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>

              <p className="text-sm text-gray-800 mb-3 line-clamp-2">
                {video.snippet.title}
              </p>

              <iframe
                width="100%"
                height="147"
                className="rounded-xl mb-3"
                src={`https://www.youtube.com/embed/${video.id.videoId}`}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
              ></iframe>

              <div className="flex items-center justify-between w-[190px] h-[28px] gap-4 mt-2">
                <span className="flex items-center gap-1 text-red-500">
                  <span className="material-symbols-rounded text-lg">
                    favorite
                  </span>{" "}
                  135
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    chat_bubble
                  </span>{" "}
                  55
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-rounded text-lg">
                    repeat
                  </span>{" "}
                  10
                </span>
              </div>
            </div>
          ))}
      </div>

      {activeTab === "YouTube" && ytVideos.length > 0 && (
        <div className="text-center mt-6">
          <a
            href={`https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-6 py-2 rounded-full shadow"
          >
            See More Videos
          </a>
        </div>
      )}
      {activeTab === "Instagram" && instaPosts.length > 0 && (
        <div className="text-center mt-6">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-6 py-2 rounded-full shadow"
          >
            See More Posts
          </a>
        </div>
      )}
      {activeTab === "Facebook" && fbPosts.length > 0 && (
        <div className="text-center mt-6">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-6 py-2 rounded-full shadow"
          >
            See More Posts
          </a>
        </div>
      )}
    </div>
  );
};

export default SocialMediaFeed;
