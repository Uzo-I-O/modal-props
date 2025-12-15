import React from 'react';
import UniversalModal from './UniversalModal';

const ConfirmModal = ({ isOpen, onClose, config = {} }) => {
  const {
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Yes',
    cancelText = 'No',
    onConfirm = () => {},
    onCancel = () => {},
    confirmButtonStyle = 'danger',
    showCloseButton = false
  } = config;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  const handleCancel = () => {
    onCancel();
    onClose();
  };

  const modalConfig = {
    title,
    showCloseButton,
    size: 'small',
    className: 'confirm-modal'
  };

  return (
    <UniversalModal isOpen={isOpen} onClose={onClose} config={modalConfig}>
      <div className="confirm-modal-content">
        <p className="confirm-modal-message">{message}</p>
        
        <div className="confirm-modal-actions">
          <button 
            className="btn btn-secondary"
            onClick={handleCancel}
          >
            {cancelText}
          </button>
          <button 
            className={`btn btn-${confirmButtonStyle}`}
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </UniversalModal>
  );
};

export default ConfirmModal;