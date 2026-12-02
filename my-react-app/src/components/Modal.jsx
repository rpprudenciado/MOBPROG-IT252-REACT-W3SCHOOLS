import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, projectTitle }) => {
  if (!isOpen) return null;

  const portalTarget = document.getElementById('modal-root') || document.body;

  return ReactDOM.createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(16, 0, 7, 0.72)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)',
          borderTop: '4px solid var(--accent)',
          padding: '2rem',
          borderRadius: '8px',
          maxWidth: '420px',
          width: '100%',
        }}
      >
        <h2 id="modal-project-title">{projectTitle}</h2>
        <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)' }}>
          Built during my 2nd Year BSIT coursework at Asia Pacific College.
          Ready for live demonstration and review.
        </p>
        <button
          type="button"
          onClick={onClose}
          style={{ marginTop: '1.25rem' }}
        >
          Close
        </button>
      </div>
    </div>,
    portalTarget
  );
};

export default Modal;
