import React, { useEffect, useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import { updateRecruiterProfile, addJob } from "../api/authService";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const [myJobs, setMyJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [newJob, setNewJob] = useState({ title: "", description: "", location: "", salary: "" });

  const token = localStorage.getItem("token");

  // Fetch profile, jobs, and applications
  const fetchData = async () => {
    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      const profileRes = await fetch("/api/recruiter/profile", { headers: { Authorization: `Bearer ${token}` } });
      const profileData = await profileRes.json();
      setProfile(profileData);

      const jobsRes = await fetch("/api/recruiter/my-jobs", { headers: { Authorization: `Bearer ${token}` } });
      const jobsData = await jobsRes.json();
      setMyJobs(jobsData);

      // Fetch applications for all jobs
      const applicationsArr = [];
      for (let job of jobsData) {
        const appRes = await fetch(`/api/recruiter/applications/${job.id}`, { headers: { Authorization: `Bearer ${token}` } });
        const appData = await appRes.json();
        applicationsArr.push(...appData);
      }
      setApplications(applicationsArr);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  // Profile handlers
  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    try {
      await updateRecruiterProfile(profile);
      setEditing(false);
      alert("Profile updated successfully!");
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Add Job handlers
  const handleNewJobChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  const handleAddJob = async () => {
    try {
      await addJob(newJob);
      alert("Job added successfully!");
      setNewJob({ title: "", description: "", location: "", salary: "" });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div>
      <DashboardNavbar onLogout={handleLogout} />
      <div className="recruiter-container">
        <h2>Recruiter Dashboard</h2>

        {/* Profile Card */}
        <div className="card">
          <h3>Profile</h3>
          <p><strong>Username:</strong> {profile.recruiter?.username}</p>
          <p><strong>Email:</strong> {profile.recruiter?.email}</p>

          <p>
            <strong>Company Name:</strong>{" "}
            {editing ? <input name="companyName" value={profile.companyName || ""} onChange={handleProfileChange}/> : profile.companyName}
          </p>
          <p>
            <strong>Website:</strong>{" "}
            {editing ? <input name="companyWebsite" value={profile.companyWebsite || ""} onChange={handleProfileChange}/> : profile.companyWebsite}
          </p>
          <p>
            <strong>Contact Number:</strong>{" "}
            {editing ? <input name="contactNumber" value={profile.contactNumber || ""} onChange={handleProfileChange}/> : profile.contactNumber}
          </p>

          {editing ? (
            <button onClick={handleSaveProfile} className="btn-save">Save</button>
          ) : (
            <button onClick={() => setEditing(true)} className="btn-edit">Edit Profile</button>
          )}
        </div>

        {/* Add Job Card */}
        <div className="card">
          <h3>Add New Job</h3>
          <input name="title" placeholder="Title" value={newJob.title} onChange={handleNewJobChange} />
          <input name="description" placeholder="Description" value={newJob.description} onChange={handleNewJobChange} />
          <input name="location" placeholder="Location" value={newJob.location} onChange={handleNewJobChange} />
          <input name="salary" placeholder="Salary" value={newJob.salary} onChange={handleNewJobChange} />
          <button onClick={handleAddJob} className="btn-add">Add Job</button>
        </div>

        {/* My Jobs Card */}
        <div className="card">
          <h3>My Job Posts</h3>
          <ul>
            {myJobs.map(job => (
              <li key={job.id}>{job.title} - {job.location} - £{job.salary}</li>
            ))}
          </ul>
        </div>

        {/* Applications Card */}
        <div className="card">
          <h3>Applications Received</h3>
          <ul>
            {applications.map(app => (
              <li key={app.id}>{app.candidateName} applied for {app.jobTitle} - Status: {app.status}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboard;
