import React, { useEffect, useState, useRef } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import "./CandidateDashboard.css";

function CandidateDashboard() {
  const [tab, setTab] = useState("jobs");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);
  const [profileDraft, setProfileDraft] = useState({});
  const [editMode, setEditMode] = useState(false);
  const cvFileRef = useRef(null);

  const token = localStorage.getItem("token");

  // Fetch Jobs
  useEffect(() => {
    if (tab === "jobs") {
      fetch("/api/candidate/jobs", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then(setJobs)
        .catch(console.error);
    }
  }, [tab, token]);

  // Fetch Applications
  useEffect(() => {
    if (tab === "applications") {
      fetch("/api/candidate/applied-jobs", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then(setApplications)
        .catch(console.error);
    }
  }, [tab, token]);

  // Fetch Profile
  useEffect(() => {
    if (tab === "profile") {
      fetch("/api/candidate/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          // Ensure profile is always an object with safe defaults
          const safeProfile = {
            fullName: data?.fullName || "",
            skills: data?.skills || "",
            experience: data?.experience || "",
            candidate: {
              email: data?.candidate?.email || "",
              username: data?.candidate?.username || "",
            },
            cvFilePath: data?.cvFilePath || "",
          };
          setProfile(safeProfile);
          setProfileDraft({
            fullName: safeProfile.fullName,
            skills: safeProfile.skills,
            experience: safeProfile.experience,
          });
        })
        .catch((err) => {
          console.error(err);
          // Fallback to empty profile if fetch fails
          setProfile({
            fullName: "",
            skills: "",
            experience: "",
            candidate: { email: "", username: "" },
            cvFilePath: "",
          });
          setProfileDraft({ fullName: "", skills: "", experience: "" });
        });
    }
  }, [tab, token]);

  const handleApply = (jobId) => {
    const cvFile = cvFileRef.current?.files[0];
    if (!cvFile) return alert("Please upload your CV before applying.");

    const formData = new FormData();
    formData.append("cv", cvFile);

    fetch(`/api/candidate/apply/${jobId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
      .then((res) => res.json())
      .then(() => alert("Application submitted successfully!"))
      .catch(console.error);
  };

  const handleProfileSave = () => {
    fetch("/api/candidate/profile", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profileDraft),
    })
      .then((res) => res.json())
      .then((updated) => {
        const safeUpdated = {
          ...updated,
          fullName: updated?.fullName || "",
          skills: updated?.skills || "",
          experience: updated?.experience || "",
          candidate: {
            email: updated?.candidate?.email || "",
            username: updated?.candidate?.username || "",
          },
          cvFilePath: updated?.cvFilePath || "",
        };
        setProfile(safeUpdated);
        setEditMode(false);
      })
      .catch(console.error);
  };

  const handleUploadCv = () => {
    const cvFile = cvFileRef.current?.files[0];
    if (!cvFile) return alert("Select a CV file first!");

    const formData = new FormData();
    formData.append("cv", cvFile);

    fetch("/api/candidate/upload-cv", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
      .then((res) => res.json())
      .then((updated) => {
        setProfile((prev) => ({ ...prev, cvFilePath: updated.cvFilePath || "" }));
        alert("CV uploaded successfully!");
      })
      .catch(console.error);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div>
      <DashboardNavbar onLogout={handleLogout} />
      <div className="candidate-container">
        <div className="tabs">
          <button className={tab === "jobs" ? "active" : ""} onClick={() => setTab("jobs")}>
            Jobs
          </button>
          <button className={tab === "applications" ? "active" : ""} onClick={() => setTab("applications")}>
            My Applications
          </button>
          <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
            My Profile
          </button>
        </div>

        {/* Jobs Tab */}
        {tab === "jobs" && (
          <div>
            <h2>Available Jobs</h2>
            <div className="job-grid">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <h4>{job.title}</h4>
                  <p>{job.company}</p>
                  <p>{job.description}</p>
                  <button onClick={() => handleApply(job.id)}>Apply</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applications Tab */}
        {tab === "applications" && (
          <div className="card">
            <h3>My Applications</h3>
            <ul>
              {applications.map((app) => (
                <li key={app.id}>
                  {app.jobTitle} - <strong>{app.status}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Profile Tab */}
        {tab === "profile" && (
          <div className="card">
            <h3>My Profile</h3>
            {!editMode ? (
              <>
                <p><strong>Name:</strong> {profile?.fullName || "N/A"}</p>
                <p><strong>Skills:</strong> {profile?.skills || "N/A"}</p>
                <p><strong>Experience:</strong> {profile?.experience || "N/A"}</p>
                <p><strong>Email:</strong> {profile?.candidate?.email || "N/A"}</p>
                {profile?.cvFilePath ? (
                  <p>
                    <strong>CV:</strong>{" "}
                    <a href={profile.cvFilePath} target="_blank" rel="noreferrer">
                      View CV
                    </a>
                  </p>
                ) : (
                  <p><strong>CV:</strong> Not uploaded</p>
                )}
                <button onClick={() => setEditMode(true)}>Edit Profile</button>
              </>
            ) : (
              <>
                <label>
                  Full Name:
                  <input
                    type="text"
                    value={profileDraft.fullName}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, fullName: e.target.value })
                    }
                  />
                </label>
                <label>
                  Skills:
                  <textarea
                    value={profileDraft.skills}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, skills: e.target.value })
                    }
                  />
                </label>
                <label>
                  Experience:
                  <textarea
                    value={profileDraft.experience}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, experience: e.target.value })
                    }
                  />
                </label>
                <label>
                  Upload CV:
                  <input type="file" ref={cvFileRef} />
                </label>
                <button onClick={handleProfileSave}>Save</button>
                <button onClick={handleUploadCv}>Upload CV</button>
                <button onClick={() => setEditMode(false)}>Cancel</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CandidateDashboard;
