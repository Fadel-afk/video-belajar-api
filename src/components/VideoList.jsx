import React, { useState } from "react";
import VideoCard from "./VideoCard";

const categories = [
  "Semua Kelas",
  "Pemasaran",
  "Desain",
  "Pengembangan Diri",
  "Bisnis",
];

const VideoList = ({ videos, onAdd, onUpdate, onDelete }) => {
  const [activeTab, setActiveTab] = useState("Semua Kelas");
  const [showForm, setShowForm] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    thumbnail: "",
    instructor: "",
    instructorPhoto: "",
    role: "",
    rating: "",
    totalStudents: "",
    price: "",
    category: "Pemasaran",
    description: ""
  });

  const resetForm = () => {
    setFormData({
      title: "",
      thumbnail: "",
      instructor: "",
      instructorPhoto: "",
      role: "",
      rating: "",
      totalStudents: "",
      price: "",
      category: "Pemasaran",
      description: ""
    });
    setEditingVideo(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingVideo) {
      onUpdate({ ...formData, id: editingVideo.id });
    } else {
      onAdd(formData);
    }
    resetForm();
    setShowForm(false);
  };

  const handleEdit = (video) => {
    setFormData(video);
    setEditingVideo(video);
    setShowForm(true);
  };

  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  const filteredVideos =
    activeTab === "Semua Kelas"
      ? videos
      : videos.filter((video) => video.category === activeTab);

  return (
    <div className="video-list">
      <h3>Koleksi Video Pembelajaran Unggulan</h3>
      <p className="desc">
        Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
      </p>

      {/* Tabs */}
      <div className="tabs">
        {categories.map((item) => (
          <button
            key={item}
            className={`tab-item ${activeTab === item ? "active" : ""}`}
            onClick={() => setActiveTab(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <button className="btn-add" onClick={() => setShowForm(true)}>Add Video</button>

      {showForm && (
        <div className="video-form-container">
          <div className="video-form">
            <h3>{editingVideo ? "Edit Video" : "Tambah Video Baru"}</h3>
            <form onSubmit={handleSubmit}>
              <label>Judul:</label>
              <input name="title" value={formData.title} onChange={handleChange} required />

              <label>Thumbnail URL:</label>
              <input name="thumbnail" value={formData.thumbnail} onChange={handleChange} required />

              <label>Instruktur:</label>
              <input name="instructor" value={formData.instructor} onChange={handleChange} required />

              <label>Foto Instruktur URL:</label>
              <input name="instructorPhoto" value={formData.instructorPhoto} onChange={handleChange} required />

              <label>Role:</label>
              <input name="role" value={formData.role} onChange={handleChange} required />

              <label>Rating:</label>
              <input type="number" step="0.1" name="rating" value={formData.rating} onChange={handleChange} required />

              <label>Jumlah Siswa:</label>
              <input type="number" name="totalStudents" value={formData.totalStudents} onChange={handleChange} required />

              <label>Harga:</label>
              <input name="price" value={formData.price} onChange={handleChange} required />

              <label>Kategori:</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.filter(c => c !== "Semua Kelas").map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <label>Deskripsi:</label>
              <textarea name="description" value={formData.description} onChange={handleChange} required />

              <div className="form-actions">
                <button type="submit">Simpan</button>
                <button type="button" onClick={handleCancel}>Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Cards */}
      <div className="video-container">
        {filteredVideos.map((video) => (
          <VideoCard 
            key={video.id} 
            {...video} 
            onEdit={() => handleEdit(video)}
            onDelete={() => onDelete(video.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoList;