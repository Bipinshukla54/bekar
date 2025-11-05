import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import FormField from '../components/FormField';
import { getFormSchema } from '../utils/storage';
import { saveAs } from 'file-saver';
import { Download, CheckCircle } from 'lucide-react';

const FormRenderer = () => {
  const { id } = useParams();
  const [formSchema, setFormSchema] = useState(null);
  const [formData, setFormData] = useState({});
  const [submissionData, setSubmissionData] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (id) {
      const schema = getFormSchema(id);
      if (schema) {
        // Migrate old schema format to new section-based format
        if (schema.fields && !schema.sections) {
          const migratedSchema = {
            ...schema,
            sections: [
              {
                id: Date.now().toString(),
                title: 'Section 1',
                description: '',
                fields: schema.fields || []
              }
            ],
            isMultiStep: false
          };
          delete migratedSchema.fields;
          setFormSchema(migratedSchema);
        } else {
          setFormSchema(schema);
        }
        
        // Initialize form data with default values
        const initialData = {};
        const sections = schema.sections || [{ fields: schema.fields || [] }];
        sections.forEach(section => {
          section.fields.forEach(field => {
            if (field.defaultValue) {
              initialData[field.id] = field.defaultValue;
            }
          });
        });
        setFormData(initialData);

        // Load existing submissions
        const existingSubmissions = JSON.parse(
          localStorage.getItem(`form_submissions_${id}`) || '[]'
        );
        setSubmissionData(existingSubmissions);
      }
    }
  }, [id]);

  const handleFieldChange = (fieldId, value) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleNextStep = () => {
    if (currentStep < formSchema.sections.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const submission = {
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      data: formData
    };

    const updatedSubmissions = [...submissionData, submission];
    setSubmissionData(updatedSubmissions);
    
    // Save to localStorage
    localStorage.setItem(
      `form_submissions_${id}`,
      JSON.stringify(updatedSubmissions)
    );

    console.log('Form submitted:', submission);
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form if multiple submissions are allowed
    if (formSchema?.settings?.allowMultipleSubmissions) {
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({});
        setCurrentStep(0);
      }, 3000);
    }
  };

  const downloadSubmissions = (format = 'json') => {
    if (format === 'json') {
      const dataStr = JSON.stringify(submissionData, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      saveAs(blob, `${formSchema.title}_submissions.json`);
    } else if (format === 'csv') {
      if (submissionData.length === 0) return;
      
      // Get all unique field names
      const fieldNames = new Set();
      submissionData.forEach(submission => {
        Object.keys(submission.data).forEach(key => fieldNames.add(key));
      });
      
      // Create CSV headers
      const headers = ['Submission ID', 'Submitted At', ...Array.from(fieldNames)];
      
      // Create CSV rows
      const rows = submissionData.map(submission => [
        submission.id,
        new Date(submission.submittedAt).toLocaleString(),
        ...Array.from(fieldNames).map(field => {
          const value = submission.data[field];
          if (Array.isArray(value)) {
            return value.join('; ');
          }
          return value || '';
        })
      ]);
      
      // Combine headers and rows
      const csvContent = [headers, ...rows]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      saveAs(blob, `${formSchema.title}_submissions.csv`);
    }
  };

  const getTotalFields = () => {
    return formSchema.sections.reduce((total, section) => total + section.fields.length, 0);
  };

  const getCompletedFields = () => {
    let completed = 0;
    formSchema.sections.forEach(section => {
      section.fields.forEach(field => {
        if (formData[field.id] && formData[field.id] !== '') {
          completed++;
        }
      });
    });
    return completed;
  };

  if (!formSchema) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">Form Not Found</h1>
          <p className="text-gray-600">The requested form could not be found.</p>
        </div>
      </div>
    );
  }

  const isMultiStep = formSchema.isMultiStep && formSchema.sections.length > 1;
  const currentSection = formSchema.sections[currentStep] || formSchema.sections[0];

  if (isSubmitted && !formSchema.settings?.allowMultipleSubmissions) {
    return (
      <div className="min-h-screen py-12 bg-gray-50">
        <div className="max-w-2xl px-4 mx-auto">
          <div className="p-8 text-center bg-white border border-gray-200 shadow-lg rounded-xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="mb-4 text-2xl font-bold text-gray-900">
              Thank you for your submission!
            </h1>
            <p className="mb-6 text-gray-600">
              Your form has been submitted successfully. We'll get back to you soon.
            </p>
            
            {submissionData.length > 0 && (
              <div className="pt-6 mt-8 border-t border-gray-200">
                <p className="mb-4 text-sm text-gray-500">
                  Total submissions: {submissionData.length}
                </p>
                <div className="flex justify-center space-x-3">
                  <button
                    onClick={() => downloadSubmissions('json')}
                    className="flex items-center px-4 py-2 space-x-2 text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON</span>
                  </button>
                  <button
                    onClick={() => downloadSubmissions('csv')}
                    className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-500 rounded-lg hover:bg-blue-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CSV</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-2xl px-4 mx-auto">
        {/* Progress Bar */}
        {isMultiStep && formSchema.settings.showProgressBar && (
          <div className="mb-8">
            <div className="flex justify-between mb-2 text-sm text-gray-600">
              <span>Step {currentStep + 1} of {formSchema.sections.length}</span>
              <span>{Math.round(((currentStep + 1) / formSchema.sections.length) * 100)}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full">
              <div
                className="h-3 transition-all duration-500 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
                style={{ width: `${((currentStep + 1) / formSchema.sections.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <div className="p-8 bg-white border border-gray-200 shadow-lg rounded-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Form Header */}
            <div className="pb-6 border-b border-gray-200">
              <h1 className="mb-3 text-3xl font-bold text-gray-900">
                {formSchema.title}
              </h1>
              {formSchema.description && (
                <p className="text-lg leading-relaxed text-gray-600">
                  {formSchema.description}
                </p>
              )}
              {isMultiStep && (
                <div className="mt-4">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {currentSection.title}
                  </h2>
                  {currentSection.description && (
                    <p className="mt-2 text-gray-600">
                      {currentSection.description}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Form Fields */}
            {currentSection.fields.map((field) => (
              <FormField
                key={field.id}
                field={field}
                value={formData[field.id] || ''}
                onChange={(value) => handleFieldChange(field.id, value)}
              />
            ))}

            {/* Navigation Buttons */}
            <div className="pt-6">
              {isMultiStep ? (
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={currentStep === 0}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      currentStep === 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    ← Previous
                  </button>
                  
                  {currentStep === formSchema.sections.length - 1 ? (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                        isSubmitting
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg'
                      } text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                    >
                      {isSubmitting ? 'Submitting...' : (formSchema.settings?.submitButtonText || 'Submit')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-6 py-3 font-semibold text-white transition-all duration-200 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl hover:from-blue-600 hover:to-indigo-700"
                    >
                      Next →
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg'
                  } text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                >
                  {isSubmitting ? 'Submitting...' : (formSchema.settings?.submitButtonText || 'Submit')}
                </button>
              )}
            </div>

            {/* Admin Section */}
            {submissionData.length > 0 && (
              <div className="pt-8 mt-12 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Form Analytics
                  </h3>
                  <span className="text-sm text-gray-500">
                    {submissionData.length} submission{submissionData.length !== 1 ? 's' : ''}
                  </span>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => downloadSubmissions('json')}
                    className="flex items-center px-4 py-2 space-x-2 text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSubmissions('csv')}
                    className="flex items-center px-4 py-2 space-x-2 text-white transition-colors rounded-lg bg-emerald-500 hover:bg-emerald-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormRenderer;