export const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? "https://hackzen26v1.onrender.com/api" : "/api");

export const checkExisting = async (data) => {
  const res = await fetch(`${API_BASE}/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  return json;
};

export const createRegistration = async (data) => {
  const res = await fetch(`${API_BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!json.success) throw new Error(json.message || "Registration failed");
  return json;
};

export const uploadFile = async (file, teamId, email, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  if (teamId) formData.append("teamId", teamId);
  if (email) formData.append("email", email);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    });
    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText);
        if (!json.success) {
          reject(new Error(json.message || "Upload failed"));
        } else {
          resolve(json);
        }
      } catch {
        reject(new Error("Upload failed"));
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.open("POST", `${API_BASE}/upload`);
    xhr.send(formData);
  });
};

export const getRegistrations = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/register?${query}`);
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json;
};

export const getRegistrationById = async (id) => {
  const res = await fetch(`${API_BASE}/register/${id}`);
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json;
};
