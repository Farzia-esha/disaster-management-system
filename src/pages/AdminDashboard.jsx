// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import { getDocuments, updateDocument, deleteDocument } from "../firebase/firestore";

const AdminDashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      const data = await getDocuments("disasterReports");
      setReports(data);
      setLoading(false);
    };
    loadReports();
  }, []);

  const handleApprove = async (id) => {
    const success = await updateDocument("disasterReports", id, { status: "verified" });
    if (success) {
      setReports(prev => prev.map(r => r.id === id ? { ...r, status: "verified" } : r));
    }
  };

  const handleReject = async (id) => {
    const success = await deleteDocument("disasterReports", id);
    if (success) {
      setReports(prev => prev.filter(r => r.id !== id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-4">
          {reports.map(report => (
            <div key={report.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <h3 className="font-bold">{report.title}</h3>
                <p>{report.location} • {report.type}</p>
                <span className={`text-xs px-2 py-1 rounded ${report.status === 'verified' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                  {report.status}
                </span>
              </div>
              <div className="space-x-2">
                {report.status !== "verified" && (
                  <button
                    onClick={() => handleApprove(report.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => handleReject(report.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;