import React, { useState } from "react";
import { useProjectColumns } from "../hooks/useProjectColumns";

const ProjectColumns = () => {
  const [payload, setPayload] = useState({ projectId: 1 });

  // This is equivalent to your Redux async thunk pattern
  const {
    data: columns,
    isLoading,
    error,
    isError,
    refetch,
  } = useProjectColumns(payload);

  const handleFetchColumns = () => {
    // This triggers the query (similar to dispatch in Redux)
    refetch();
  };

  const handleChangePayload = () => {
    // Change payload to trigger new query
    setPayload({ projectId: Math.floor(Math.random() * 10) + 1 });
  };

  if (isLoading) {
    return (
      <div className="loading">
        <h3>Loading project columns...</h3>
        <div className="spinner"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="error">
        <h3>Error loading project columns</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="project-columns">
      <h2>Project Columns (Redux-like Pattern)</h2>
      <p>This demonstrates the pattern similar to your async thunk</p>

      <div className="controls">
        <button onClick={handleFetchColumns} className="fetch-btn">
          Fetch Columns
        </button>
        <button onClick={handleChangePayload} className="change-btn">
          Change Project ID
        </button>
      </div>

      <div className="payload-info">
        <h4>Current Payload:</h4>
        <pre>{JSON.stringify(payload, null, 2)}</pre>
      </div>

      <div className="columns-grid">
        <h3>Project Columns:</h3>
        {columns?.slice(0, 5).map((column) => (
          <div key={column.id} className="column-card">
            <h4>{column.title}</h4>
            <p>{column.body.substring(0, 50)}...</p>
            <small>ID: {column.id}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectColumns;
