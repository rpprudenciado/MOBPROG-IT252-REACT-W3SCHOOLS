import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, projectTitle }) => {
  if (!isOpen) return null;

  const portalTarget = document.getElementById('modal-root') || document.body;

  return ReactDOM.createPortal(
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: 'var(--card-bg)',
          color: 'var(--card-text)',
          padding: '2rem',
          borderRadius: '8px',
          maxWidth: '400px',
          width: '90%',
          borderTop: '4px solid #f2a900',
        }}
      >
        <h2>{projectTitle}</h2>
        <p style={{ marginTop: '0.75rem' }}>
          Built during my 2nd Year at Asia Pacific College. Ready for live demo!
        </p>
        <button type="button" onClick={onClose} style={{ marginTop: '1rem' }}>
          Close
        </button>
      </div>
    </div>,
    portalTarget
  );
};

export default Modal;
