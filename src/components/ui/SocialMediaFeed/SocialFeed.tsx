import React, { useEffect, useState } from "react";
import bhagvaLogo from "../../../assets/Bhagva_logo.png";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "src/reduxStore/hooks/hooks";
import { fetchFaceBookPosts, fetchInstaPosts, fetchYouTubeVideos, } from "src/reduxStore/slices/SocialMediaSlice";
import { FaceBookPosts, InstaPost, YouTubeVideos } from "src/types/types";

const tabs = ["Instagram", "Facebook", "YouTube"];

const SocialMediaFeed: React.FC = () => {
  const dispatch = useAppDispatch();
  const { instaPosts, faceBookPosts, youTubeVideos, loading, error, } = useAppSelector((state) => state.socialMedia);

  const [activeTab, setActiveTab] = useState("Instagram");

  useEffect(() => {
    if (activeTab === "Instagram" && instaPosts.length === 0) {
      dispatch(fetchInstaPosts());
    } else if (activeTab === "Facebook" && faceBookPosts.length === 0) {
      dispatch(fetchFaceBookPosts());
    } else if (activeTab === "YouTube" && youTubeVideos.length === 0) {
      dispatch(fetchYouTubeVideos());
    }
  }, [dispatch, activeTab, instaPosts.length, faceBookPosts.length, youTubeVideos.length]);

  const renderInstagramCard = (post: InstaPost) => (
    <div key={post?.id} className="p-4 bg-white rounded-2xl  transition hover:shadow-md w-[347px]" >
      <Header />
      <p className="text-sm text-gray-800 mb-3 line-clamp-2">
        {post?.caption}
      </p>

      {(post?.media_type === "IMAGE" || post?.media_type === "CAROUSEL_ALBUM") && (
        <img
          src={post?.media_url}
          alt="Instagram"
          className="w-full h-[147px] rounded-xl mb-3 object-cover"
        />
      )}
      {post?.media_type === "VIDEO" && (
        <video
          controls
          src={post?.media_url}
          className="w-full h-[147px] rounded-xl mb-3 object-cover"
        />
      )}
      <EngagementStats />
    </div>
  );

  const renderFacebookCard = (post: FaceBookPosts) => (
    <div key={post?.id} className="p-4 bg-white  rounded-2xl transition hover:shadow-md w-[347px]">
      <Header />
      <p className="text-sm text-gray-800 mb-3 line-clamp-2">
        {post?.message}
      </p>
      {post?.full_picture && (
        <img
          src={post?.full_picture}
          alt="Facebook"
          className="w-full h-[147px] rounded-xl mb-3 object-cover"
        />
      )}
      <EngagementStats />
    </div>
  );

  const renderYouTubeCard = (video: YouTubeVideos) => (
    <div key={video?.id.videoId} className="p-4 bg-white  rounded-2xl transition hover:shadow-md w-[347px] border-2" >
      <Header />
      <p className="text-sm text-gray-800 mb-3 line-clamp-2">
        {video?.snippet.title}
      </p>
      <iframe
        width="100%"
        height="147"
        className="rounded-xl mb-3"
        src={`https://www.youtube.com/embed/${video?.id.videoId}`}
        title="YouTube video"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <EngagementStats />
    </div>
  );

  const Header = () => (
    <div className="flex items-center gap-3 mb-3">
      <img src={bhagvaLogo} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
      <div>
        <p className="font-semibold text-sm text-primary">Bhagva</p>
        <p className="text-xs text-gray-500">2 hours ago</p>
      </div>
    </div>
  );

  const EngagementStats = () => (
    <div className="flex items-center justify-between w-[190px] h-[28px] gap-4 mt-2">
      <span className="flex items-center gap-1 text-red-500">
        <span className="material-symbols-rounded text-lg">favorite</span> 120
      </span>
      <span className="flex items-center gap-1 text-gray-500">
        <span className="material-symbols-rounded text-lg">chat_bubble</span> 35
      </span>
      <span className="flex items-center gap-1 text-gray-500">
        <span className="material-symbols-rounded text-lg">repeat</span> 15
      </span>
    </div>
  );
  return (
    <div className="w-full p-4 bg-white mt-6">
      <h2 className="text-sm text-black mb-2">Social Media Feed</h2>
      <hr className=" border-primary border-t mb-2 " />
      <div className="flex mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 transition ${activeTab === tab
              ? "border-b-2 border-primary text-primary"
              : "text-secondary"
              }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && (
        <div className="text-red-500 text-sm py-4 text-center">{error}</div>
      )}

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-primary border-solid"></div>
        </div>
      ) : (
        <>
          {activeTab === "Instagram" && instaPosts.length === 0 && (
            <p className="text-center text-gray-500">
              No Instagram posts found.
            </p>
          )}
          {activeTab === "Facebook" && faceBookPosts.length === 0 && (
            <p className="text-center text-gray-500">
              No Facebook posts found.
            </p>
          )}
          {activeTab === "YouTube" && youTubeVideos.length === 0 && (
            <p className="text-center text-gray-500">
              No YouTube videos found.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {activeTab === "Instagram" &&
              instaPosts.length > 0 &&
              renderInstagramCard(instaPosts[0])}

            {activeTab === "Facebook" &&
              faceBookPosts.length > 0 &&
              renderFacebookCard(faceBookPosts[0])}

            {activeTab === "YouTube" &&
              youTubeVideos.length > 0 &&
              renderYouTubeCard(youTubeVideos[0])}
          </div>

          {activeTab === "YouTube" && youTubeVideos.length > 0 && (
            <div className="text-center mt-6">
              <Link to={`https://www.youtube.com/channel/UC02wOQwkjvz6PuNBho1EquA`} target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-secondary text-white text-sm px-6 py-2 rounded-full">
                See More Videos
              </Link>
            </div>
          )}
          {activeTab === "Instagram" && instaPosts.length > 0 && (
            <div className="text-center mt-6">
              <Link to="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-secondary text-white text-sm px-6 py-2 rounded-full ">
                See More Posts
              </Link>
            </div>
          )}
          {activeTab === "Facebook" && faceBookPosts.length > 0 && (
            <div className="text-center mt-6">
              <Link to="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-secondary text-white text-sm px-6 py-2 rounded-full">
                See More Posts
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SocialMediaFeed;
