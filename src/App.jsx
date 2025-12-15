import React from 'react';
import { useModalManager, MODAL_TYPES } from './components/ModalRegistry.jsx';
import './App.css';

function App() {
  const { openModal, renderModal } = useModalManager();

  // Configuration for Confirm Modal
  const handleOpenConfirmModal = () => {
    const confirmConfig = {
      title: 'Permanent Data Deletion Warning',
      message: `You are about to permanently delete the following items:

• Customer Database (2,847 records)
• Order History (15,392 transactions) 
• Product Reviews (8,751 reviews)
• User Preferences & Settings
• Backup Archives (Last 6 months)

This action will completely remove all selected data from our servers and cannot be undone. All associated files, relationships, and dependencies will also be permanently destroyed.

⚠️ WARNING: This operation affects multiple users and systems. Please ensure you have proper authorization and have notified all stakeholders.

Are you absolutely certain you want to proceed with this irreversible action?`,
      confirmText: 'Yes, Delete Everything',
      cancelText: 'Cancel & Keep Data',
      confirmButtonStyle: 'danger',
      onConfirm: () => {
        console.log('Critical data deletion confirmed!');
        alert('🗑️ Deletion process initiated. All data has been permanently removed from the system.');
      },
      onCancel: () => {
        console.log('Data deletion cancelled - wise choice!');
      }
    };

    openModal(MODAL_TYPES.CONFIRM, confirmConfig);
  };

  // Configuration for Form Modal
  const handleOpenFormModal = () => {
    const formConfig = {
      title: 'Enterprise Account Registration',
      submitText: 'Create Enterprise Account',
      cancelText: 'Cancel Registration',
      fields: [
        {
          name: 'companyName',
          label: 'Company/Organization Name',
          type: 'text',
          placeholder: 'Enter your company or organization name',
          required: true
        },
        {
          name: 'firstName',
          label: 'Primary Contact First Name',
          type: 'text',
          placeholder: 'Enter primary contact first name',
          required: true
        },
        {
          name: 'lastName',
          label: 'Primary Contact Last Name',
          type: 'text',
          placeholder: 'Enter primary contact last name',
          required: true
        },
        {
          name: 'jobTitle',
          label: 'Job Title/Position',
          type: 'text',
          placeholder: 'e.g., CEO, CTO, Project Manager',
          required: true
        },
        {
          name: 'email',
          label: 'Business Email Address',
          type: 'email',
          placeholder: 'Enter your business email (company domain preferred)',
          required: true,
          validation: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? true : 'Please enter a valid email address';
          }
        },
        {
          name: 'phone',
          label: 'Business Phone Number',
          type: 'tel',
          placeholder: '+1 (555) 123-4567',
          required: true,
          validation: (value) => {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            return phoneRegex.test(value.replace(/[\s\-\(\)]/g, '')) ? true : 'Please enter a valid phone number';
          }
        },
        {
          name: 'industry',
          label: 'Industry Sector',
          type: 'select',
          required: true,
          options: [
            { value: 'technology', label: 'Technology & Software' },
            { value: 'finance', label: 'Financial Services' },
            { value: 'healthcare', label: 'Healthcare & Medical' },
            { value: 'manufacturing', label: 'Manufacturing' },
            { value: 'retail', label: 'Retail & E-commerce' },
            { value: 'education', label: 'Education' },
            { value: 'government', label: 'Government & Public Sector' },
            { value: 'nonprofit', label: 'Non-Profit Organization' },
            { value: 'consulting', label: 'Consulting Services' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'companySize',
          label: 'Company Size',
          type: 'select',
          required: true,
          options: [
            { value: '1-10', label: '1-10 employees' },
            { value: '11-50', label: '11-50 employees' },
            { value: '51-200', label: '51-200 employees' },
            { value: '201-500', label: '201-500 employees' },
            { value: '501-1000', label: '501-1000 employees' },
            { value: '1000+', label: '1000+ employees' }
          ]
        },
        {
          name: 'website',
          label: 'Company Website',
          type: 'url',
          placeholder: 'https://www.yourcompany.com',
          required: false,
          validation: (value) => {
            if (!value) return true;
            const urlRegex = /^https?:\/\/.+\..+/;
            return urlRegex.test(value) ? true : 'Please enter a valid URL (including http:// or https://)';
          }
        },
        {
          name: 'address',
          label: 'Business Address',
          type: 'textarea',
          placeholder: 'Enter your complete business address including street, city, state/province, and postal code',
          required: true
        },
        {
          name: 'department',
          label: 'Department',
          type: 'select',
          required: true,
          options: [
            { value: 'it', label: 'Information Technology' },
            { value: 'hr', label: 'Human Resources' },
            { value: 'finance', label: 'Finance & Accounting' },
            { value: 'marketing', label: 'Marketing & Sales' },
            { value: 'operations', label: 'Operations' },
            { value: 'executive', label: 'Executive Leadership' },
            { value: 'legal', label: 'Legal & Compliance' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'budget',
          label: 'Annual Budget Range (USD)',
          type: 'select',
          required: true,
          options: [
            { value: 'under-10k', label: 'Under $10,000' },
            { value: '10k-25k', label: '$10,000 - $25,000' },
            { value: '25k-50k', label: '$25,000 - $50,000' },
            { value: '50k-100k', label: '$50,000 - $100,000' },
            { value: '100k-250k', label: '$100,000 - $250,000' },
            { value: '250k-500k', label: '$250,000 - $500,000' },
            { value: 'over-500k', label: 'Over $500,000' }
          ]
        },
        {
          name: 'timezone',
          label: 'Primary Business Timezone',
          type: 'select',
          required: true,
          options: [
            { value: 'pst', label: 'Pacific Standard Time (PST)' },
            { value: 'mst', label: 'Mountain Standard Time (MST)' },
            { value: 'cst', label: 'Central Standard Time (CST)' },
            { value: 'est', label: 'Eastern Standard Time (EST)' },
            { value: 'gmt', label: 'Greenwich Mean Time (GMT)' },
            { value: 'cet', label: 'Central European Time (CET)' },
            { value: 'jst', label: 'Japan Standard Time (JST)' },
            { value: 'aest', label: 'Australian Eastern Time (AEST)' }
          ]
        },
        {
          name: 'services',
          label: 'Required Services (Select all that apply)',
          type: 'checkbox-group',
          required: true,
          options: [
            { value: 'cloud-hosting', label: 'Cloud Hosting & Infrastructure' },
            { value: 'data-analytics', label: 'Data Analytics & Business Intelligence' },
            { value: 'security', label: 'Cybersecurity & Compliance' },
            { value: 'integration', label: 'System Integration & APIs' },
            { value: 'support', label: '24/7 Technical Support' },
            { value: 'training', label: 'Staff Training & Onboarding' },
            { value: 'consulting', label: 'Strategic Consulting' },
            { value: 'custom-dev', label: 'Custom Development' }
          ]
        },
        {
          name: 'implementation',
          label: 'Preferred Implementation Timeline',
          type: 'radio',
          required: true,
          options: [
            { value: 'asap', label: 'As soon as possible (Rush)' },
            { value: '1-month', label: 'Within 1 month' },
            { value: '1-3-months', label: '1-3 months' },
            { value: '3-6-months', label: '3-6 months' },
            { value: '6-12-months', label: '6-12 months' },
            { value: 'flexible', label: 'Flexible timeline' }
          ]
        },
        {
          name: 'users',
          label: 'Expected Number of System Users',
          type: 'number',
          placeholder: 'Enter estimated number of users',
          required: true,
          validation: (value) => {
            const num = parseInt(value);
            return num > 0 ? true : 'Please enter a valid number of users';
          }
        },
        {
          name: 'locations',
          label: 'Number of Business Locations',
          type: 'number',
          placeholder: 'Enter number of locations/offices',
          required: true,
          validation: (value) => {
            const num = parseInt(value);
            return num > 0 ? true : 'Please enter a valid number of locations';
          }
        },
        {
          name: 'compliance',
          label: 'Compliance Requirements',
          type: 'checkbox-group',
          required: false,
          options: [
            { value: 'gdpr', label: 'GDPR (General Data Protection Regulation)' },
            { value: 'hipaa', label: 'HIPAA (Health Insurance Portability)' },
            { value: 'sox', label: 'SOX (Sarbanes-Oxley Act)' },
            { value: 'pci', label: 'PCI DSS (Payment Card Industry)' },
            { value: 'iso27001', label: 'ISO 27001 (Information Security)' },
            { value: 'fisma', label: 'FISMA (Federal Information Security)' },
            { value: 'none', label: 'No specific compliance requirements' }
          ]
        },
        {
          name: 'currentSystems',
          label: 'Current Systems & Software',
          type: 'textarea',
          placeholder: 'List your current systems, software, and tools that need to be integrated or replaced...',
          required: true
        },
        {
          name: 'challenges',
          label: 'Current Business Challenges',
          type: 'textarea',
          placeholder: 'Describe the main challenges you are facing that this solution should address...',
          required: true
        },
        {
          name: 'goals',
          label: 'Primary Business Goals',
          type: 'textarea',
          placeholder: 'What are your main objectives and expected outcomes from this implementation?',
          required: true
        },
        {
          name: 'priority',
          label: 'Project Priority Level',
          type: 'radio',
          required: true,
          options: [
            { value: 'critical', label: 'Critical - Business operations depend on it' },
            { value: 'high', label: 'High - Important for growth and efficiency' },
            { value: 'medium', label: 'Medium - Would improve operations' },
            { value: 'low', label: 'Low - Nice to have enhancement' }
          ]
        },
        {
          name: 'newsletter',
          label: 'Communication Preferences',
          type: 'checkbox-group',
          required: false,
          options: [
            { value: 'newsletter', label: 'Subscribe to monthly newsletter' },
            { value: 'updates', label: 'Receive product updates' },
            { value: 'marketing', label: 'Marketing communications' },
            { value: 'events', label: 'Event invitations and webinars' }
          ]
        },
        {
          name: 'referral',
          label: 'How did you hear about us?',
          type: 'select',
          required: false,
          options: [
            { value: 'google', label: 'Google Search' },
            { value: 'social', label: 'Social Media' },
            { value: 'referral', label: 'Referred by colleague/partner' },
            { value: 'event', label: 'Conference/Event' },
            { value: 'advertisement', label: 'Online Advertisement' },
            { value: 'existing-client', label: 'Existing client recommendation' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'requirements',
          label: 'Additional Requirements & Notes',
          type: 'textarea',
          placeholder: 'Any additional requirements, special considerations, or questions you would like to discuss...',
          required: false
        }
      ],
      initialValues: {
        companyName: '',
        firstName: '',
        lastName: '',
        jobTitle: '',
        email: '',
        phone: '',
        industry: '',
        companySize: '',
        website: '',
        address: '',
        department: '',
        budget: '',
        timezone: '',
        services: [],
        implementation: '',
        users: '',
        locations: '',
        compliance: [],
        currentSystems: '',
        challenges: '',
        goals: '',
        priority: '',
        newsletter: [],
        referral: '',
        requirements: ''
      },
      onSubmit: (formData) => {
        console.log('Enterprise registration submitted:', formData);
        alert(`🎉 Enterprise registration submitted successfully!\n\nCompany: ${formData.companyName}\nContact: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\n\nOur enterprise team will contact you within 24 hours to complete the setup process.`);
      },
      onCancel: () => {
        console.log('Enterprise registration cancelled');
      }
    };

    openModal(MODAL_TYPES.FORM, formConfig);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Props-Based Single Modal Rendering Demo</h1>
        <p>Click the buttons below to see different modal types in action</p>
      </header>

      <main className="app-main">
        <div className="demo-section">
          <h2>Modal Demos</h2>
          
          <div className="button-group">
            <button 
              className="demo-btn confirm-btn"
              onClick={handleOpenConfirmModal}
            >
              🗑️ Delete Critical Data
            </button>
            
            <button 
              className="demo-btn form-btn"
              onClick={handleOpenFormModal}
            >
              🏢 Enterprise Registration
            </button>
          </div>
        </div>

        <div className="info-section">
          <h3>How It Works</h3>
          <ul>
            <li><strong>UniversalModal:</strong> Base modal component with common functionality</li>
            <li><strong>ConfirmModal:</strong> Extends UniversalModal for confirmation dialogs</li>
            <li><strong>FormModal:</strong> Extends UniversalModal for form inputs with validation</li>
            <li><strong>MODAL_REGISTRY:</strong> Maps modal types to components for easy management</li>
          </ul>
          
          <h3>Key Features</h3>
          <ul>
            <li>Props-based configuration for all modal types</li>
            <li>Single modal rendering system</li>
            <li>Keyboard navigation (ESC to close)</li>
            <li>Click outside to close</li>
            <li>Form validation and error handling</li>
            <li>Customizable styling and sizing</li>
          </ul>
        </div>
      </main>

      {/* Render the active modal */}
      {renderModal()}
    </div>
  );
}

export default App;