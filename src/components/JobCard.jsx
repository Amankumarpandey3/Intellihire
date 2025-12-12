function JobCard({ job, onDelete, onUpdate }) {
  return (
    <div
      style={{
        background: "white",
        padding: "1rem",
        marginBottom: "1rem",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      {/* ✅ Show Job ID */}
      <p style={{ fontSize: "14px", color: "#6b7280" }}>
        <strong>ID:</strong> {job.id}
      </p>

      <h3>{job.title}</h3>
      <p>{job.company} • {job.location}</p>
      <p>{job.type} • {job.salary}</p>
      <p>{job.description}</p>

      <p><strong>Posted at:</strong> {job.postTime}</p>
      <p><strong>Last date:</strong> {job.lastDate}</p>

      {/* ✅ Action Buttons */}
      <div style={{ marginTop: "1rem", display: "flex", gap: "10px" }}>
        <button
          onClick={() => onUpdate(job.id)}
          style={{
            background: "#6366f1",
            color: "white",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Update
        </button>

        <button
          onClick={() => onDelete(job.id)}
          style={{
            background: "#ef4444",
            color: "white",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
