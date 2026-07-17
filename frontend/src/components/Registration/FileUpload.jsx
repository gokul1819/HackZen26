import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUploadCloud, FiCheck, FiFile, FiX, FiLoader } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { uploadFile } from "../../services/api";

const ALLOWED = [".pdf", ".pptx", ".ppt"];
const MAX_SIZE = 10 * 1024 * 1024;

function FileUpload({ teamId, email, onComplete }) {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const validateFile = (f) => {
    const ext = "." + f.name.split(".").pop().toLowerCase();
    if (!ALLOWED.includes(ext)) {
      setError("Only PDF and PPT/PPTX files are allowed");
      return false;
    }
    if (f.size > MAX_SIZE) {
      setError("File size must be under 10MB");
      return false;
    }
    setError("");
    return true;
  };

  const handleFile = (f) => {
    if (validateFile(f)) {
      setFile(f);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    setError("");

    try {
      await uploadFile(file, teamId, email, (p) => setProgress(p));
      setUploaded(true);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError("");
    setProgress(0);
  };

  return (
    <div className="upload-page">
      <motion.div
        className="upload-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {!uploaded ? (
          <>
            <div className="upload-header">
              <div className="upload-success-icon-wrap">
                <FiCheck size={28} />
              </div>
              <h2>Registration Successful!</h2>
              {teamId && <p className="upload-team-id">Team ID: <strong>{teamId}</strong></p>}
              <p className="upload-sub">Now upload your presentation (PPT/PDF)</p>
            </div>

            <div
              className={`drop-zone ${dragActive ? "active" : ""} ${error ? "has-error" : ""}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => !uploading && inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.pptx,.ppt"
                onChange={handleChange}
                style={{ display: "none" }}
              />

              <AnimatePresence mode="wait">
                {file ? (
                  <motion.div
                    key="file"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="drop-file-info"
                  >
                    <FiFile size={32} className="file-icon" />
                    <p className="file-name">{file.name}</p>
                    <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    {!uploading && (
                      <button className="file-remove" onClick={(e) => { e.stopPropagation(); removeFile(); }}>
                        <FiX size={16} />
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="drop-empty"
                  >
                    <FiUploadCloud size={40} className="upload-icon" />
                    <p className="drop-text">Drag & drop your file here</p>
                    <p className="drop-sub">or <span className="browse-link">Browse</span></p>
                    <p className="drop-hint">PDF or PPT/PPTX up to 10MB</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {error && (
              <motion.p
                className="upload-error"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.p>
            )}

            {uploading && (
              <div className="progress-section">
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="progress-info">
                  <FiLoader className="spin" size={14} />
                  <span>Uploading... {progress}%</span>
                </div>
              </div>
            )}

            {file && !uploading && (
              <motion.button
                className="btn btn-primary upload-btn"
                onClick={handleUpload}
                whileTap={{ scale: 0.97 }}
              >
                <FiUploadCloud size={18} />
                Upload File
              </motion.button>
            )}

            {!file && !uploading && (
              <button
                className="btn btn-secondary upload-skip"
                onClick={() => setUploaded(true)}
              >
                Skip for now
              </button>
            )}
          </>
        ) : (
          <motion.div
            className="upload-done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="upload-done-icon">
              <FiCheck size={36} />
            </div>
            <h2>{file ? "File Uploaded!" : "Registration Complete!"}</h2>
            {teamId && <p className="upload-team-id">Team ID: <strong>{teamId}</strong></p>}
            <p className="upload-done-sub">
              {file
                ? "Your presentation has been uploaded successfully."
                : "You can upload your presentation later."}
            </p>
            <button 
              className="btn btn-primary" 
              onClick={onComplete || (() => navigate("/"))}
              style={{ marginTop: "24px", minWidth: "160px" }}
            >
              Go Back to Home
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default FileUpload;
