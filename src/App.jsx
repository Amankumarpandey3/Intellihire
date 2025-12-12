import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";


function App() {
  const [selected, setSelected] = useState("post");
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [searchId, setSearchId] = useState("");

  const [nextId, setNextId] = useState(1);

const handleAddJob = (job) => {
  setJobs([{ id: nextId, ...job }, ...jobs]);
  setNextId(nextId + 1);
};


  // ✅ Delete Job
  const handleDelete = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // ✅ Open Update Form
  const handleUpdate = (id) => {
    const job = jobs.find((j) => j.id === id);
    setEditingJob(job);
  };

  // ✅ Find Job by ID
  const handleFind = (id) => {
    const job = jobs.find((job) => job.id === id);
    if (job) {
      alert(`Job Found:\nTitle: ${job.title}\nCompany: ${job.company}`);
    } else {
      alert("Job not found");
    }
  };

  const filteredJobs = jobs;

  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Navbar employerName="Employer Name" />

      <div style={{ display: "flex" }}>
        <Sidebar selected={selected} onSelect={setSelected} />

        <div style={{ flex: 1, padding: "2rem" }}>

          {/* ✅ Update Form */}
          {editingJob && (
            <div
              style={{
                background: "white",
                padding: "1rem",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                marginBottom: "1.5rem",
              }}
            >
              <h3>Update Job</h3>

              <input
                value={editingJob.title}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, title: e.target.value })
                }
                placeholder="Job Title"
              />

              <input
                value={editingJob.company}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, company: e.target.value })
                }
                placeholder="Company"
              />

              <input
                value={editingJob.location}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, location: e.target.value })
                }
                placeholder="Location"
              />

              <input
                value={editingJob.salary}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, salary: e.target.value })
                }
                placeholder="Salary"
              />

              <textarea
                value={editingJob.description}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, description: e.target.value })
                }
                placeholder="Description"
              />

              <button
                onClick={() => {
                  setJobs(
                    jobs.map((j) =>
                      j.id === editingJob.id ? editingJob : j
                    )
                  );
                  setEditingJob(null);
                }}
                style={{
                  background: "#6366f1",
                  color: "white",
                  padding: "8px",
                  borderRadius: "6px",
                }}
              >
                Save Changes
              </button>

              <button
                onClick={() => setEditingJob(null)}
                style={{
                  background: "gray",
                  color: "white",
                  padding: "8px",
                  borderRadius: "6px",
                  marginLeft: "10px",
                }}
              >
                Cancel
              </button>
            </div>
          )}

          {/* ✅ Banner */}
          <div
            style={{
              background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
              color: "white",
              padding: "1.8rem",
              borderRadius: "12px",
              marginBottom: "1.5rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            <h2 style={{ margin: 0 }}>
              {selected === "post" ? "Post a New Job" : "Job Listings"}
            </h2>
            <p style={{ marginTop: "0.5rem", opacity: 0.9 }}>
              {selected === "post"
                ? "Add a new job opening using the form below."
                : "Browse all jobs you have posted."}
            </p>
          </div>

          {/* ✅ ONLY show Find Job by ID on LIST page */}
          {selected === "list" && (
            <div
              style={{
                background: "white",
                padding: "1rem",
                borderRadius: "10px",
                marginBottom: "1.5rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <h3>Find Job by ID</h3>

              <input
                type="number"
                placeholder="Enter Job ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                style={{ padding: "8px", marginRight: "10px" }}
              />

              <button
                onClick={() => handleFind(Number(searchId))}
                style={{
                  background: "#0ea5e9",
                  color: "white",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  border: "none",
                }}
              >
                Find
              </button>
            </div>
          )}

          {/* ✅ Page Switch */}
          {selected === "post" && <JobForm onAddJob={handleAddJob} />}

          {selected === "list" && (
            <JobList
              jobs={filteredJobs}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
