const API_URL = "https://TU_BACKEND.onrender.com";

fetch(API_URL + "/health")
  .then(res => res.json())
  .then(data => console.log("Backend OK:", data))
  .catch(() => console.log("Error conectando backend"));