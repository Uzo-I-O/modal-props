import React from 'react';
import ConfirmModal from './ConfirmModal';
import FormModal from './FormModal';
import UniversalModal from './UniversalModal';

// Modal Registry - Maps modal types to their respective components
export const MODAL_REGISTRY = {
  confirm: ConfirmModal,
  form: FormModal,
  universal: UniversalModal,
};

// Modal Types Constants
export const MODAL_TYPES = {
  CONFIRM: 'confirm',
  FORM: 'form',
  UNIVERSAL: 'universal',
};

// Helper function to get modal component by type
export const getModalComponent = (type) => {
  const ModalComponent = MODAL_REGISTRY[type];
  
  if (!ModalComponent) {
    console.warn(`Modal type "${type}" not found in registry. Falling back to UniversalModal.`);
    return MODAL_REGISTRY.universal;
  }
  
  return ModalComponent;
};

// Modal Manager Hook
export const useModalManager = () => {
  const [activeModal, setActiveModal] = React.useState(null);

  const openModal = (type, config = {}) => {
    setActiveModal({ type, config });
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const renderModal = () => {
    console.log('renderModal called, activeModal:', activeModal);
    
    if (!activeModal) return null;

    const { type, config } = activeModal;
    console.log('Modal type:', type, 'Config:', config);
    
    const ModalComponent = getModalComponent(type);
    console.log('ModalComponent:', ModalComponent);

    return (
      <ModalComponent
        isOpen={true}
        onClose={closeModal}
        config={config}
      />
    );
  };

  return {
    openModal,
    closeModal,
    renderModal,
    activeModal,
    isModalOpen: !!activeModal,
  };
};

export default MODAL_REGISTRY;