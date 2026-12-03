import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  const cardStyle = {
    border: '1px solid var(--card-border)',
    borderRadius: '8px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? 'var(--card-bg)' : 'var(--card-ongoing-bg)',
    color: 'var(--card-text)',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = (
      <span style={{ color: 'var(--status-done)', fontWeight: 'bold' }}>
        Completed
      </span>
    );
  } else {
    statusBadge = (
      <span style={{ color: 'var(--status-ongoing)', fontWeight: 'bold' }}>
        Ongoing APC Project
      </span>
    );
  }

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p style={{ color: 'var(--card-muted)', marginTop: '4px' }}>
        <small>Subject: {course}</small>
      </p>
      <p style={{ marginTop: '6px' }}>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '10px 0' }}>{statusBadge}</div>

      <button type="button" onClick={() => onSelect(title)}>
        View Details
      </button>
    </div>
  );
};

export default ProjectCard;
