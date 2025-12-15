import React, { useState } from 'react';
import UniversalModal from './UniversalModal';

const FormModal = ({ isOpen, onClose, config = {} }) => {
  const {
    title = 'Form',
    fields = [],
    submitText = 'Submit',
    cancelText = 'Cancel',
    onSubmit = () => {},
    onCancel = () => {},
    showCloseButton = true,
    initialValues = {}
  } = config;

  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (isOpen) {
      setFormData(initialValues);
      setErrors({});
    }
  }, [isOpen, initialValues]);

  const handleInputChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    fields.forEach(field => {
      const value = formData[field.name];
      
      if (field.required) {
        if (field.type === 'checkbox-group') {
          if (!Array.isArray(value) || value.length === 0) {
            newErrors[field.name] = `Please select at least one option for ${field.label}`;
          }
        } else if (!value || value.toString().trim() === '') {
          newErrors[field.name] = `${field.label} is required`;
        }
      }
      
      if (field.validation && value && (Array.isArray(value) ? value.length > 0 : true)) {
        const validationResult = field.validation(value);
        if (validationResult !== true) {
          newErrors[field.name] = validationResult;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  };

  const handleCancel = () => {
    onCancel();
    onClose();
  };

  const modalConfig = {
    title,
    showCloseButton,
    size: 'medium',
    className: 'form-modal'
  };

  const renderField = (field) => {
    const { name, label, type = 'text', placeholder, options = [] } = field;
    const value = formData[name] || (type === 'checkbox-group' ? [] : '');
    const error = errors[name];

    switch (type) {
      case 'textarea':
        return (
          <div key={name} className="form-field">
            <label htmlFor={name} className="form-label">{label}</label>
            <textarea
              id={name}
              name={name}
              value={value}
              onChange={(e) => handleInputChange(name, e.target.value)}
              placeholder={placeholder}
              className={`form-textarea ${error ? 'error' : ''}`}
              rows="4"
            />
            {error && <span className="form-error">{error}</span>}
          </div>
        );
        
      case 'select':
        return (
          <div key={name} className="form-field">
            <label htmlFor={name} className="form-label">{label}</label>
            <select
              id={name}
              name={name}
              value={value}
              onChange={(e) => handleInputChange(name, e.target.value)}
              className={`form-select ${error ? 'error' : ''}`}
            >
              <option value="">Select {label}</option>
              {options.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {error && <span className="form-error">{error}</span>}
          </div>
        );

      case 'checkbox-group':
        return (
          <div key={name} className={`form-field checkbox-field ${error ? 'error' : ''}`}>
            <label className="form-label">{label}</label>
            <div className="checkbox-group">
              {options.map(option => (
                <label key={option.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={Array.isArray(value) && value.includes(option.value)}
                    onChange={(e) => {
                      const currentValues = Array.isArray(value) ? value : [];
                      const newValues = e.target.checked
                        ? [...currentValues, option.value]
                        : currentValues.filter(v => v !== option.value);
                      handleInputChange(name, newValues);
                    }}
                    className="checkbox-input"
                  />
                  <span className="checkbox-label">{option.label}</span>
                </label>
              ))}
            </div>
            {error && <span className="form-error">{error}</span>}
          </div>
        );

      case 'radio':
        return (
          <div key={name} className={`form-field radio-field ${error ? 'error' : ''}`}>
            <label className="form-label">{label}</label>
            <div className="radio-group">
              {options.map(option => (
                <label key={option.value} className="radio-item">
                  <input
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={value === option.value}
                    onChange={(e) => handleInputChange(name, e.target.value)}
                    className="radio-input"
                  />
                  <span className="radio-label">{option.label}</span>
                </label>
              ))}
            </div>
            {error && <span className="form-error">{error}</span>}
          </div>
        );
        
      default:
        return (
          <div key={name} className="form-field">
            <label htmlFor={name} className="form-label">{label}</label>
            <input
              id={name}
              name={name}
              type={type}
              value={value}
              onChange={(e) => handleInputChange(name, e.target.value)}
              placeholder={placeholder}
              className={`form-input ${error ? 'error' : ''}`}
            />
            {error && <span className="form-error">{error}</span>}
          </div>
        );
    }
  };

  return (
    <UniversalModal isOpen={isOpen} onClose={onClose} config={modalConfig}>
      <form className="form-modal-body" onSubmit={handleSubmit}>
        {fields.map((field) => renderField(field))}

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            {cancelText}
          </button>
          <button type="submit" className="btn btn-primary">
            {submitText}
          </button>
        </div>
      </form>
    </UniversalModal>
  );
};

export default FormModal;