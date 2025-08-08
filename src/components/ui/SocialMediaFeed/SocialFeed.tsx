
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

const IG_USER_ID = "17841401626862367"; // Replace with actual IG Business ID
const ACCESS_TOKEN_INSTA = import.meta.env
  .VITE_INSTAGRAM_ACCESS_TOKEN as string;

const FB_PAGE_ID = "415256701667709"; // Replace with actual Facebook Page ID
const FB_PAGE_ACCESS_TOKEN = import.meta.env
  .VITE_FACEBOOK_ACCESS_TOKEN as string;

const SocialMediaFeed: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Instagram");
  const [instaPosts, setInstaPosts] = useState<InstagramPost[]>([]);
  const [fbPosts, setFbPosts] = useState<FacebookPost[]>([]);

  const [error, setError] = useState<string | null>(null);
  console.log("fbPosts", fbPosts);
  useEffect(() => {
    const fetchInstagramMedia = async () => {
      try {
        // Step 1: Get list of media IDs
        const res = await fetch(
          `https://graph.facebook.com/v23.0/${IG_USER_ID}/media?access_token=${ACCESS_TOKEN_INSTA}`
        );
        const data = await res.json();

        if (data.error) {
          setError(data.error.message);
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
      }
    };

    const fetchFacebookPosts = async () => {
      try {
        const res = await fetch(
          `https://graph.facebook.com/v23.0/${FB_PAGE_ID}/posts?fields=message,full_picture,permalink_url,created_time&access_token=${FB_PAGE_ACCESS_TOKEN}`
        );
        const data = await res.json();
        console.log("facebook", data);

        if (data.error) {
          setError(data.error.message);
          return;
        }

        setFbPosts(data.data); // Show only first post
      } catch (err) {
        console.error(err);
        setError("Failed to fetch Facebook posts");
      }
    };

    if (activeTab === "Instagram") {
      fetchInstagramMedia();
    } else if (activeTab === "Facebook") {
      fetchFacebookPosts();
    }
    // else if (activeTab === "YouTube") {
    //     {

    //     }
  }, [activeTab]);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold text-orange-600 mb-4">
        Social Media Feed
      </h2>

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {activeTab === "Instagram" && instaPosts.length > 0 && (
          <div
            key={instaPosts[0].id}
            className="p-4 bg-gray-50 rounded-xl shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-3 mb-2">
              <img
                src={bhagvaLogo}
                alt="Profile"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold text-sm">Bhagva</p>
                <p className="text-xs text-gray-500">Instagram Post</p>
              </div>
            </div>

            <p className="text-sm text-gray-800 mb-2 line-clamp-2">
              {instaPosts[0].caption}
            </p>

            {instaPosts[0].media_type === "IMAGE" ||
            instaPosts[0].media_type === "CAROUSEL_ALBUM" ? (
              <img
                src={instaPosts[0].media_url}
                alt="Instagram"
                className="w-full rounded-lg"
              />
            ) : instaPosts[0].media_type === "VIDEO" ? (
              <video
                controls
                src={instaPosts[0].media_url}
                className="w-full rounded-lg"
              />
            ) : null}

            <div className="flex justify-between text-sm text-gray-600 mt-4">
              <span>❤️ 120</span>
              <span>💬 35</span>
              <span>🔁 15</span>
            </div>
          </div>
        )}
        {activeTab === "Facebook" && fbPosts.length > 0 && (
          <div
            key={fbPosts[0].id}
            className="p-4 bg-gray-50 rounded-xl shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-3 mb-2">
              <img
                src={bhagvaLogo}
                alt="Profile"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold text-sm">Bhagva</p>
                <p className="text-xs text-gray-500">Facebook Post</p>
              </div>
            </div>

            <p className="text-sm text-gray-800 mb-2 line-clamp-2">
              {fbPosts[0].message}
            </p>

            {fbPosts[0].full_picture && (
              <img
                src={fbPosts[0].full_picture}
                alt="Facebook"
                className="w-full rounded-lg"
              />
            )}

            <div className="flex justify-between text-sm text-gray-600 mt-4">
              <span>👍 120</span>
              <span>💬 20</span>
              <span>🔁 10</span>
            </div>
          </div>
        )}
      </div>

      {instaPosts.length > 0 && (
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
    </div>
  );
};

export default SocialMediaFeed;
