import React from 'react';
import './UniversalModal.css';

// Universal modal shell that renders whatever children are passed to it.
// Configuration such as title/size lives in the `config` prop,
// while actual JSX content should be passed as normal React children.
const UniversalModal = ({ isOpen, onClose, config = {}, children }) => {
  if (!isOpen) return null;

  const {
    title = 'Modal',
    content,
    showCloseButton = true,
    size = 'medium',
    className = '',
  } = config;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div
      className="universal-modal-overlay"
      onClick={handleOverlayClick}
    >
      <div className={`universal-modal ${size} ${className}`}>
        <div className="universal-modal-header">
          <h2 className="universal-modal-title">{title}</h2>
          {showCloseButton && (
            <button
              className="universal-modal-close-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              ×
            </button>
          )}
        </div>

        <div className="universal-modal-body">
          {content && <div className="universal-modal-content">{content}</div>}
          {children}
        </div>
      </div>
    </div>
  );
};

export default UniversalModal;