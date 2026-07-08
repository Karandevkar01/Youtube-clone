import React, { useEffect, useState } from "react";
import Style from "../CSS/MainBox.module.css";

const MainBox = ({ searchQuery }) => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function apiData(query = "") {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;

    if (!apiKey) {
      setError("Add your YouTube Data API key to the .env file as VITE_YOUTUBE_API_KEY.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const params = {
      part: "snippet",
      maxResults: 12,
      key: apiKey,
      type: "video",
      regionCode: "IN",
    };

    if (query) {
      params.q = query;
    } else {
      params.chart = "mostPopular";
    }

    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/${query ? "search" : "videos"}?${new URLSearchParams(params)}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || "Failed to load videos.");
      }

      const resultItems = (data.items || []).map((item) => ({
        ...item,
        id: item.id?.videoId || item.id,
      }));

      setVideos(resultItems);
      setSelectedVideo("");
    } catch (err) {
      setError(err.message);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    apiData(searchQuery);
  }, [searchQuery]);

  return (
    <main className={Style.main}>
      {selectedVideo && (
        <div className={Style.player}>
          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${selectedVideo}`}
            title="YouTube Player"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {loading && <p>Loading videos...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && videos.length === 0 && (
        <p>No videos found for this search.</p>
      )}

      {videos.map((video) => (
        <article
          key={video.id}
          className={Style.card}
          onClick={() => setSelectedVideo(video.id)}
        >
          <img
            src={video.snippet?.thumbnails?.high?.url || "https://placehold.co/320x180"}
            alt={video.snippet?.title || "Video thumbnail"}
          />

          <h3>{video.snippet?.title || "Untitled video"}</h3>
        </article>
      ))}
    </main>
  );
};

export default MainBox;