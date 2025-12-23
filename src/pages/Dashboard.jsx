import { useState } from "react";
import api from "../services/api";

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/resumes/upload/1", formData);

      console.log("Upload response:", res.data);

      setScore(res.data.score);
      alert("Resume uploaded successfully ✅");

    } catch (err) {
      console.error(err);
      setError("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload Resume</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadResume} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {score && <h3>Resume Match Score: {score}%</h3>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Dashboard;
