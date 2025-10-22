// import React, { useState } from 'react'
// import './moodSongs.css'

// const MoodSongs = ({Songs}) => {

  
//   return (
//     <div className='mood-songs bg-red-200'>
//       <h2>Recommended Songs</h2>
//         {Songs.map((song, index) => (
//           <div key={index} className='song'>

//             <div className="title">
//               <h3>{song.title}</h3>
//               <p>{song.artist}</p>
//             </div>
//             <div className="play-pause-buuton">
//               <audio src={song.audio} controls></audio>
//               <i className="ri-play-circle-fill"></i>
//               <i className="ri-pause-line"></i>
//             </div>
//           </div>
//         ))}
//       </div>
//   )
// }

// export default MoodSongs

import axios from "axios";
import React, { useState } from "react";

const MoodSongs = ({ songs }) => {

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    mood: "",
    audio: null,
  });
    const [loading, setLoading] = useState(false);

     const handleChange = (e) => {
    if (e.target.name === "audio") {
      setFormData({ ...formData, audio: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("artist", formData.artist);
      form.append("mood", formData.mood);
      form.append("audio", formData.audio);

      const res = await axios.post("http://localhost:5000/songs", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log(res.data);
      alert("✅ Song added successfully!");
      setShowModal(false);
      setFormData({ title: "", artist: "", mood: "", audio: null });
    } catch (error) {
      console.error(error);
      alert(" Failed to add song");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="sm:w-full md:w-[80vw] mt-8 overflow-y-auto">

  <div className="flex justify-center mb-3">
        <button
         onClick={() => setShowModal(true)}
        className="px-6 py-2 bg-green-500 rounded-lg shadow hover:bg-green-600 transition">
           Add your personal fav Song
        </button>
      </div>

      <h2 className="text-xl font-bold mb-4 text-center">🎶 Recommended Songs</h2>

      {songs.length === 0 ? (
        <p className="text-gray-400 text-center">No songs found. Try detecting your mood!</p>
      ) : (
        <div className="space-y-4 ">
          {songs.map((song, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition "
            >
              <div>
                <h3 className="text-lg font-semibold">{song.title}</h3>
                <p className="text-gray-400 text-sm">{song.artist}</p>
              </div>
              <audio
                src={song.audio}
                controls
                className="w-28 md:w-80"
              />
            </div>
          ))}
        </div>
      )}

      {/* Add Song button */}
      

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center px-4 ">
          <div className="bg-gray-900 p-6 rounded-xl shadow-xl w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setShowModal(false)}
            >
              ✖
            </button>

            <h3 className="text-xl font-semibold mb-4 text-center">Add a New Song</h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="title"
                placeholder="Song Title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="artist"
                placeholder="Artist Name"
                value={formData.artist}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-indigo-500"
              />

              <select
                name="mood"
                value={formData.mood}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="">Select Mood</option>
                <option value="happy">😊 Happy</option>
                <option value="sad">😢 Sad</option>
                <option value="angry">😡 Angry</option>
                <option value="surprised">😲 Surprised</option>
                <option value="neutral">😐 Neutral</option>
              </select>

              <input
                type="file"
                name="audio"
                accept="audio/*"
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-indigo-500 file:text-white hover:file:bg-indigo-600"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-indigo-500 rounded-lg shadow hover:bg-indigo-600 transition disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Add Song"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodSongs;
