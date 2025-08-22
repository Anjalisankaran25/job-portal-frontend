import React, { useEffect, useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");
  const loggedInUsername = localStorage.getItem("username"); // admin username

  useEffect(() => {
    // Fetch users and exclude logged-in admin
    fetch("/api/admin/users", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        const usersArray = Array.isArray(data) ? data : data.users || [];
        setUsers(usersArray.filter(u => u.username !== loggedInUsername));
      })
      .catch(console.error);

    // Fetch all jobs
    fetch("/api/admin/jobs", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(console.error);
  }, [token, loggedInUsername]);

  const deleteUser = (id) => {
    fetch(`/api/admin/delete-user/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => setUsers(users.filter(u => u.id !== id)))
      .catch(console.error);
  };

  const deleteJob = (id) => {
    fetch(`/api/admin/delete-job/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => setJobs(jobs.filter(j => j.id !== id)))
      .catch(console.error);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "/login";
  };

  return (
    <div>
      <DashboardNavbar onLogout={handleLogout} username={loggedInUsername} />
      <div className="admin-container">
        <h2>Admin Dashboard</h2>
        <div className="grid-container">
          {/* Users Management */}
          <div className="card">
            <h3>Manage Users</h3>
            {users.length === 0 ? (
              <p>No users found.</p>
            ) : (
              <ul>
                {users.map(user => (
                  <li key={user.id}>
                    {user.username} 
                    <button onClick={() => deleteUser(user.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Jobs Management */}
          <div className="card">
            <h3>Manage Jobs</h3>
            {jobs.length === 0 ? (
              <p>No jobs found.</p>
            ) : (
              <ul>
                {jobs.map(job => (
                  <li key={job.id}>
                    {job.title} 
                    <button onClick={() => deleteJob(job.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
