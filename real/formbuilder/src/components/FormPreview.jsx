import React, { useState } from 'react';
import FormField from './FormField';
import { Eye, Smartphone, Tablet, Monitor, ChevronLeft, ChevronRight } from 'lucide-react';

const FormPreview = ({ formSchema }) => {
  const [formData, setFormData] = useState({});
  const [viewMode, setViewMode] = useState('desktop');
  const [currentStep, setCurrentStep] = useState(0);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted successfully! Check the console for form data.');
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

  const viewModes = [
    { id: 'desktop', label: 'Desktop', icon: Monitor, width: 'w-full' },
    { id: 'tablet', label: 'Tablet', icon: Tablet, width: 'w-3/4' },
    { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 'w-80' }
  ];

  const currentSection = formSchema.sections[currentStep] || formSchema.sections[0];
  const isMultiStep = formSchema.isMultiStep && formSchema.sections.length > 1;

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="p-6">
        {/* Preview Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
            {isMultiStep && (
              <span className="text-sm text-gray-500">
                Step {currentStep + 1} of {formSchema.sections.length}
              </span>
            )}
          </div>
          
          <div className="flex items-center p-1 space-x-1 bg-white border border-gray-200 rounded-lg">
            {viewModes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setViewMode(id)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  viewMode === id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        {isMultiStep && formSchema.settings.showProgressBar && (
          <div className="mb-6">
            <div className="flex justify-between mb-2 text-sm text-gray-600">
              <span>Progress</span>
              <span>{Math.round(((currentStep + 1) / formSchema.sections.length) * 100)}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 transition-all duration-300 bg-blue-500 rounded-full"
                style={{ width: `${((currentStep + 1) / formSchema.sections.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Preview Container */}
        <div className="flex justify-center">
          <div className={`${viewModes.find(m => m.id === viewMode)?.width} max-w-2xl`}>
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Form Header */}
                <div className="pb-4 border-b border-gray-200">
                  <h1 className="mb-2 text-2xl font-bold text-gray-900">
                    {formSchema.title}
                  </h1>
                  {formSchema.description && (
                    <p className="text-gray-600">{formSchema.description}</p>
                  )}
                  {isMultiStep && (
                    <div className="mt-3">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {currentSection.title}
                      </h2>
                      {currentSection.description && (
                        <p className="mt-1 text-sm text-gray-600">
                          {currentSection.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Form Fields */}
                {getTotalFields() === 0 ? (
                  <div className="py-8 text-center text-gray-500">
                    No fields added yet
                  </div>
                ) : (
                  currentSection.fields.map((field) => (
                    <FormField
                      key={field.id}
                      field={field}
                      value={formData[field.id] || field.defaultValue || ''}
                      onChange={(value) => handleFieldChange(field.id, value)}
                    />
                  ))
                )}

                {/* Navigation Buttons */}
                {getTotalFields() > 0 && (
                  <div className="pt-4">
                    {isMultiStep ? (
                      <div className="flex justify-between">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          disabled={currentStep === 0}
                          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                            currentStep === 0
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          <ChevronLeft className="inline w-4 h-4 mr-1" />
                          Previous
                        </button>
                        
                        {currentStep === formSchema.sections.length - 1 ? (
                          <button
                            type="submit"
                            className="px-6 py-3 font-medium text-white transition-all duration-200 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          >
                            {formSchema.settings?.submitButtonText || 'Submit'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="px-6 py-3 font-medium text-white transition-all duration-200 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                          >
                            Next
                            <ChevronRight className="inline w-4 h-4 ml-1" />
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="submit"
                        className="w-full px-6 py-3 font-medium text-white transition-all duration-200 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        {formSchema.settings?.submitButtonText || 'Submit'}
                      </button>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormPreview;