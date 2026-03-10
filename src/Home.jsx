import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import VideoList from "./components/VideoList";
import HeroBot from "./components/HeroSectionBot";
import Footer from "./Footer";
import * as api from "./services/api";
import "./Home.css";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await api.getVideos();
      setVideos(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addVideo = async (newVideo) => {
    try {
      const response = await api.addVideo(newVideo);
      setVideos([...videos, response.data]);
    } catch (err) {
      alert("Gagal menambah video: " + err.message);
    }
  };

  const updateVideo = async (updatedVideo) => {
    try {
      const response = await api.updateVideo(updatedVideo.id, updatedVideo);
      setVideos(videos.map(v => v.id === response.data.id ? response.data : v));
    } catch (err) {
      alert("Gagal mengupdate video: " + err.message);
    }
  };

  const deleteVideo = async (id) => {
    try {
      await api.deleteVideo(id);
      setVideos(videos.filter(v => v.id !== id));
    } catch (err) {
      alert("Gagal menghapus video: " + err.message);
    }
  };

  if (loading) return <div className="loader">Memuat video...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <>
      <Navbar />
      <div className="home-content">
        <HeroSection />
        <VideoList
          videos={videos}
          onAdd={addVideo}
          onUpdate={updateVideo}
          onDelete={deleteVideo}
        />
        <HeroBot />
      </div>
      <Footer />
    </>
  );
};

export default Home;