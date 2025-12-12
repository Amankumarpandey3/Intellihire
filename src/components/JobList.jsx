import React from "react";
import JobCard from "./JobCard";

function JobList({ jobs,onDelete,onUpdate,onFind }) {
  if (jobs.length === 0) {
    return <p>No jobs found. Try changing filters or add a new job.</p>;
  }

  return (
    <div style={{ marginTop: "1.5rem" }}>
      {jobs.map((job) => (
        <JobCard key={job.id} 
        job={job}
        onDelete={onDelete}
        onUpdate={onUpdate}
        onFind={onFind}
        />
      ))}
    </div>
  );
}

export default JobList;
