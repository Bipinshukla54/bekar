/**
 * Generate a unique form ID
 * @returns {string} - Unique identifier
 */
export const generateFormId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Validate form field data
 * @param {Object} field - Field object to validate
 * @returns {boolean} - True if valid
 */
export const validateField = (field) => {
  if (!field.id || !field.type || !field.label) {
    return false;
  }
  
  // Validate options for select/radio/checkbox fields
  if (['select', 'radio', 'checkbox'].includes(field.type)) {
    return Array.isArray(field.options) && field.options.length > 0;
  }
  
  return true;
};

/**
 * Validate complete form schema
 * @param {Object} schema - Form schema to validate
 * @returns {Object} - Validation result with isValid and errors
 */
export const validateFormSchema = (schema) => {
  const errors = [];
  
  if (!schema.id) {
    errors.push('Form must have an ID');
  }
  
  if (!schema.title || schema.title.trim() === '') {
    errors.push('Form must have a title');
  }
  
  if (!Array.isArray(schema.fields)) {
    errors.push('Form must have fields array');
  } else {
    schema.fields.forEach((field, index) => {
      if (!validateField(field)) {
        errors.push(`Field at position ${index + 1} is invalid`);
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} - Cloned object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Sanitize string for use as filename
 * @param {string} str - String to sanitize
 * @returns {string} - Sanitized string
 */
export const sanitizeFilename = (str) => {
  return str
    .replace(/[^a-zA-Z0-9]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .toLowerCase();
};

/**
 * Format date for display
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date string
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};