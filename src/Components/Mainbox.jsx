import React, { useEffect, useState } from "react";
import Style from "../CSS/MainBox.module.css";

const MainBox = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState("");

  async function apiData() {
    const params = {
      part: "snippet",
      chart: "mostPopular",
      maxResults: 12,
      regionCode: "IN",
      key: import.meta.env.VITE_YOUTUBE_API_KEY,
    };

    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?${new URLSearchParams(
        params
      )}`
    );

    const data = await res.json();
    setVideos(data.items);
  }

  useEffect(() => {
    apiData();
  }, []);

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

      {videos.map((video) => (
        <article
          key={video.id}
          className={Style.card}
          onClick={() => setSelectedVideo(video.id)}
        >
          <img
            src={video.snippet.thumbnails.high.url}
            alt={video.snippet.title}
          />

          <h3>{video.snippet.title}</h3>
        </article>
      ))}
    </main>
  );
};

export default MainBox;