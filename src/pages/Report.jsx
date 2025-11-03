// import React from 'react';

// const Report = () => {
//     return (
//         <div>
//            Heloo 
//         </div>
//     );
// };

// export default Report;


// src/pages/Report.jsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { addDocument } from "../firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/firebaseConfig";
import { serverTimestamp } from "firebase/firestore";

const Report = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    location: "",
    description: "",
    date: new Date().toISOString().slice(0, 16),
    image: null,
  });

  const disasterTypes = [
    "Flood", "Earthquake", "Fire", "Cyclone", "Landslide", "Drought", "Accident", "Other"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      e.target.value = "";
    } else {
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const { title, type, location, description, date, image } = formData;
    if (!title || !type || !location || !description) {
      setError("Please fill all required fields.");
      setLoading(false);
      return;
    }

    try {
      let imageUrl = "";
      if (image) {
        const imageRef = ref(storage, `disaster-reports/${user.uid}_${Date.now()}_${image.name}`);
        await uploadBytes(imageRef, image);
        imageUrl = await getDownloadURL(imageRef);
      }

      await addDocument("disasterReports", {
        userId: user.uid,
        email: user.email,
        title,
        type,
        location,
        description,
        date,
        imageUrl,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setSuccess("Report submitted successfully!");
      setFormData({
        title: "", type: "", location: "", description: "",
        date: new Date().toISOString().slice(0, 16), image: null
      });
      document.getElementById("image").value = "";
    } catch (err) {
      console.error("Submit error:", err);
      setError("Failed to submit report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-red-700 mb-2">Report a Disaster</h1>
        <p className="text-gray-600 mb-6">Your report helps us respond faster.</p>

        {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{success}</div>}
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Report Title *"
            required
            disabled={loading}
            className="w-full px-4 py-3 border rounded-lg"
          />
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full px-4 py-3 border rounded-lg"
          >
            <option value="">Select Disaster Type *</option>
            {disasterTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <input
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location *"
            required
            disabled={loading}
            className="w-full px-4 py-3 border rounded-lg"
          />
          <input
            name="date"
            type="datetime-local"
            value={formData.date}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full px-4 py-3 border rounded-lg"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description *"
            required
            disabled={loading}
            rows="4"
            className="w-full px-4 py-3 border rounded-lg resize-none"
          />
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={loading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>

        <div className="mt-6 p-3 bg-gray-100 rounded text-sm">
          <p><strong>Reporter:</strong> {user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default Report;