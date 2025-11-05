// Local storage keys
const FORMS_STORAGE_KEY = 'formcraft_forms';
const SUBMISSIONS_STORAGE_PREFIX = 'form_submissions_';

/**
 * Save form schema to localStorage
 * @param {Object} formSchema - Form schema to save
 */
export const saveFormSchema = (formSchema) => {
  try {
    const existingForms = getAllForms();
    const formIndex = existingForms.findIndex(form => form.id === formSchema.id);
    
    if (formIndex >= 0) {
      existingForms[formIndex] = { ...formSchema, updatedAt: new Date().toISOString() };
    } else {
      existingForms.push({ ...formSchema, createdAt: new Date().toISOString() });
    }
    
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(existingForms));
    return true;
  } catch (error) {
    console.error('Error saving form schema:', error);
    return false;
  }
};

/**
 * Get form schema from localStorage
 * @param {string} formId - Form ID to retrieve
 * @returns {Object|null} - Form schema or null if not found
 */
export const getFormSchema = (formId) => {
  try {
    const forms = getAllForms();
    return forms.find(form => form.id === formId) || null;
  } catch (error) {
    console.error('Error getting form schema:', error);
    return null;
  }
};

/**
 * Get all forms from localStorage
 * @returns {Array} - Array of all forms
 */
export const getAllForms = () => {
  try {
    const formsJson = localStorage.getItem(FORMS_STORAGE_KEY);
    return formsJson ? JSON.parse(formsJson) : [];
  } catch (error) {
    console.error('Error getting all forms:', error);
    return [];
  }
};

/**
 * Delete form schema from localStorage
 * @param {string} formId - Form ID to delete
 * @returns {boolean} - True if successfully deleted
 */
export const deleteFormSchema = (formId) => {
  try {
    const forms = getAllForms();
    const filteredForms = forms.filter(form => form.id !== formId);
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(filteredForms));
    
    // Also delete associated submissions
    localStorage.removeItem(`${SUBMISSIONS_STORAGE_PREFIX}${formId}`);
    
    return true;
  } catch (error) {
    console.error('Error deleting form schema:', error);
    return false;
  }
};

/**
 * Save form submission
 * @param {string} formId - Form ID
 * @param {Object} submissionData - Submission data
 * @returns {boolean} - True if successfully saved
 */
export const saveFormSubmission = (formId, submissionData) => {
  try {
    const storageKey = `${SUBMISSIONS_STORAGE_PREFIX}${formId}`;
    const existingSubmissions = getFormSubmissions(formId);
    
    const newSubmission = {
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      data: submissionData
    };
    
    existingSubmissions.push(newSubmission);
    localStorage.setItem(storageKey, JSON.stringify(existingSubmissions));
    
    return true;
  } catch (error) {
    console.error('Error saving form submission:', error);
    return false;
  }
};

/**
 * Get form submissions
 * @param {string} formId - Form ID
 * @returns {Array} - Array of submissions
 */
export const getFormSubmissions = (formId) => {
  try {
    const storageKey = `${SUBMISSIONS_STORAGE_PREFIX}${formId}`;
    const submissionsJson = localStorage.getItem(storageKey);
    return submissionsJson ? JSON.parse(submissionsJson) : [];
  } catch (error) {
    console.error('Error getting form submissions:', error);
    return [];
  }
};

/**
 * Export form data (schema + submissions)
 * @param {string} formId - Form ID
 * @returns {Object|null} - Complete form data or null if not found
 */
export const exportFormData = (formId) => {
  try {
    const schema = getFormSchema(formId);
    const submissions = getFormSubmissions(formId);
    
    if (!schema) {
      return null;
    }
    
    return {
      schema,
      submissions,
      exportedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error exporting form data:', error);
    return null;
  }
};

/**
 * Clear all form data (for development/testing)
 * @returns {boolean} - True if successfully cleared
 */
export const clearAllFormData = () => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key === FORMS_STORAGE_KEY || key.startsWith(SUBMISSIONS_STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
    return true;
  } catch (error) {
    console.error('Error clearing form data:', error);
    return false;
  }
};

// Initialize with example form if no forms exist
export const initializeExampleForm = () => {
  const existingForms = getAllForms();
  if (existingForms.length === 0) {
    const exampleForm = {
      id: 'example_contact_form',
      title: 'Contact Us',
      description: 'Get in touch with us using this contact form.',
      sections: [
        {
          id: 'contact_section',
          title: 'Contact Information',
          description: 'Please provide your contact details',
          fields: [
            {
              id: 'name',
              type: 'text',
              label: 'Full Name',
              placeholder: 'Enter your full name',
              required: true,
              defaultValue: '',
              order: 0
            },
            {
              id: 'email',
              type: 'email',
              label: 'Email Address',
              placeholder: 'Enter your email address',
              required: true,
              defaultValue: '',
              order: 1
            },
            {
              id: 'subject',
              type: 'select',
              label: 'Subject',
              required: true,
              options: ['General Inquiry', 'Support Request', 'Feedback', 'Other'],
              defaultValue: '',
              order: 2
            }
          ]
        },
        {
          id: 'message_section',
          title: 'Your Message',
          description: 'Tell us how we can help you',
          fields: [
            {
              id: 'message',
              type: 'textarea',
              label: 'Message',
              placeholder: 'Enter your message here...',
              required: true,
              defaultValue: '',
              order: 0
            }
          ]
        }
      ],
      isMultiStep: false,
      settings: {
        submitButtonText: 'Send Message',
        showRequiredLabel: true,
        allowMultipleSubmissions: true,
        showProgressBar: true
      },
      createdAt: new Date().toISOString()
    };
    
    saveFormSchema(exampleForm);
  }
};

// Initialize example form on import
initializeExampleForm();