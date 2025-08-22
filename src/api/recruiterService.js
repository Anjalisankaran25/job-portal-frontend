import axios from "axios";

const API_URL = "http://localhost:8080/api/recruiter";
const token = localStorage.getItem("token");

export const getMyJobs = () => {
  return axios.get(`${API_URL}/my-jobs`, {
    headers: { Authorization: token }
  });
};

export const addJob = (job) => {
  return axios.post(`${API_URL}/add-job`, {
    ...job,
    salary: parseFloat(job.salary)
  }, { headers: { Authorization: token } });
};

export const getRecruiterProfile = () => {
  return axios.get(`${API_URL}/profile`, { headers: { Authorization: token } });
};

export const updateRecruiterProfile = (profile) => {
  return axios.put(`${API_URL}/profile`, profile, { headers: { Authorization: token } });
};

export const getApplications = (jobId) => {
  return axios.get(`${API_URL}/applications/${jobId}`, { headers: { Authorization: token } });
};
