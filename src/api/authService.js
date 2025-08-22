import axios from "axios";

const API_URL = "http://localhost:8080/api/auth"; // Spring Boot backend
const URL = "http://localhost:8080/api"; // recruiter APIs
//const CANDIDATE_URL = "http://localhost:8080/api/candidate"; // candidate APIs

// Save token & role to localStorage
const setSession = (token, role) => {
  localStorage.setItem("jwtToken", token);
  localStorage.setItem("userRole", role);
};

// Get token
export const getToken = () => localStorage.getItem("jwtToken");

// Get role
export const getRole = () => localStorage.getItem("userRole");


// Login API
export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/login`, {
    username,
    password
  });

  if (response.data?.accessToken && response.data?.roles) {
    // Save token with "Bearer " prefix
    setSession(`Bearer ${response.data.accessToken}`, response.data.roles[0]);
  }

  return response.data;
};

// Register API
export const register = async (username, email, password, role) => {
  const response = await axios.post(`${API_URL}/register`, {
    username,
    email,
    password,
    role
  });
  return response.data;
};

// Get protected resource example
export const getProtectedData = async () => {
  const token = getToken();
  return axios.get("http://localhost:8080/api/test/user", {
    headers: { Authorization: `Bearer ${token}` }
  });
};

// Get Recruiter Profile
export const getRecruiterProfile = async () => {
  return axios.get("http://localhost:8080/api/recruiter/profile", {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
};

// Get Candidate Profile
export const getCandidateProfile = async () => {
  return axios.get("http://localhost:8080/api/candidate/profile", {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
};

// Update recruiter profile
export const updateRecruiterProfile = async (profileData) => {
  const token = getToken();
  const response = await axios.put(`${URL}/recruiter/profile`, profileData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Add new job
export const addJob = async (jobData) => {
  const token = getToken();
  const response = await axios.post(`${URL}/recruiter/add-job`, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};