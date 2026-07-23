import { useState, useRef } from "react";
import { Check, FileText } from "lucide-react";
import { API_BASE } from "../../services/api";

function Success({ registrationId }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const xhr = new XMLHttpRequest();
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          setProgress(Math.round((e.loaded / e.total) * 100));
        }
      });
      xhr.onload = () => {
        setUploading(false);
        setUploaded(true);
      };
      xhr.onerror = () => {
        setUploading(false);
        alert("Upload failed. Please try again.");
      };
      xhr.open("POST", `${API_BASE}/upload`);
      xhr.send(formData);
    } catch {
      setUploading(false);
    }
  };

  return (
    <div className="success-page">
      <div className="success-icon"><Check size={32} strokeWidth={2.5} /></div>
      <h2>Registration Successful!</h2>
      <p>Your team has been registered for HackZen'26.</p>
      <div className="reg-id">{registrationId}</div>
      <p style={{ color: "var(--text-secondary)", marginBottom: "40px" }}>
        Save this ID for future reference.
      </p>

      {!uploaded ? (
        <div className="upload-section">
          <h3>Now Upload PPT/PDF</h3>

          <div
            className={`drop-zone ${dragActive ? "active" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.pptx,.ppt"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <div className="drop-icon"><FileText size={32} /></div>
            <p className="drop-text">
              {file ? file.name : "Drop Here"}
            </p>
            <p className="drop-sub">or <span className="browse-link">Browse</span></p>
            <p className="drop-hint">PDF or PPT up to 10MB</p>
          </div>

          {file && !uploading && (
            <button className="btn btn-primary" onClick={handleUpload} style={{ marginTop: "20px" }}>
              Upload File
            </button>
          )}

          {uploading && (
            <div className="progress-container">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="progress-text">{progress}%</span>
            </div>
          )}
        </div>
      ) : (
        <div className="upload-success">
          <div className="upload-success-icon"><Check size={28} strokeWidth={2.5} /></div>
          <p>File uploaded successfully!</p>
        </div>
      )}
    </div>
  );
}

export default Success;
