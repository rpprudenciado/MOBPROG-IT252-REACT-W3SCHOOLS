import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS Object with Ternary Operator
  const cardStyle = {
    border: '1px solid var(--border-color)',
    borderTop: '3px solid var(--accent)',
    borderRadius: '8px',
    padding: '1.25rem',
    backgroundColor: isCompleted ? 'var(--bg-surface)' : 'var(--bg-subtle)',
    color: 'var(--text-primary)',
    boxShadow: '0 2px 6px rgba(16, 0, 7, 0.08)',
  };

  // JSX If Statement handled via variable before return
  let statusBadge;
  if (isCompleted) {
    statusBadge = (
      <span style={{ color: '#2e6b40', fontWeight: 600 }}>
        Status: Completed
      </span>
    );
  } else {
    statusBadge = (
      <span style={{ color: '#8a5a00', fontWeight: 600 }}>
        Status: Ongoing APC Project
      </span>
    );
  }

  return (
    <article style={cardStyle}>
      <h3>{title}</h3>
      <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
        <small>Subject: {course}</small>
      </p>
      <p style={{ marginTop: '0.5rem' }}>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '0.75rem 0' }}>{statusBadge}</div>

      <button type="button" onClick={() => onSelect(title)}>
        View Details
      </button>
    </article>
  );
};

export default ProjectCard;
