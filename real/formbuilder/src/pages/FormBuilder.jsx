import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import FormFieldsSidebar from '../components/FormFieldsSidebar';
import FormCanvas from '../components/FormCanvas';
import FormPreview from '../components/FormPreview';
import FormExportModal from '../components/FormExportModal';
import SectionManager from '../components/SectionManager';
import { generateFormId } from '../utils/helpers';
import { saveFormSchema, getFormSchema } from '../utils/storage';

const FormBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formSchema, setFormSchema] = useState({
    id: id || generateFormId(),
    title: 'Untitled Form',
    description: '',
    sections: [
      {
        id: generateFormId(),
        title: 'Section 1',
        description: '',
        fields: []
      }
    ],
    isMultiStep: false,
    settings: {
      submitButtonText: 'Submit',
      showRequiredLabel: true,
      allowMultipleSubmissions: true,
      showProgressBar: true
    }
  });
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [selectedField, setSelectedField] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showSectionManager, setShowSectionManager] = useState(false);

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
                id: generateFormId(),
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
      }
    }
  }, [id]);

  useEffect(() => {
    // Auto-save form schema
    const timeoutId = setTimeout(() => {
      saveFormSchema(formSchema);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [formSchema]);

  const addField = (fieldType) => {
    const currentSection = formSchema.sections[currentSectionIndex];
    const newField = {
      id: generateFormId(),
      type: fieldType,
      label: `${fieldType.charAt(0).toUpperCase() + fieldType.slice(1)} Field`,
      placeholder: '',
      required: false,
      options: fieldType === 'select' || fieldType === 'radio' ? ['Option 1', 'Option 2'] : undefined,
      defaultValue: '',
      validation: {},
      order: currentSection.fields.length
    };

    setFormSchema(prev => {
      const newSections = [...prev.sections];
      newSections[currentSectionIndex] = {
        ...newSections[currentSectionIndex],
        fields: [...newSections[currentSectionIndex].fields, newField]
      };
      return { ...prev, sections: newSections };
    });
    setSelectedField(newField.id);
  };

  const updateField = (fieldId, updates) => {
    setFormSchema(prev => {
      const newSections = prev.sections.map(section => ({
        ...section,
        fields: section.fields.map(field =>
          field.id === fieldId ? { ...field, ...updates } : field
        )
      }));
      return { ...prev, sections: newSections };
    });
  };

  const deleteField = (fieldId) => {
    setFormSchema(prev => {
      const newSections = prev.sections.map(section => ({
        ...section,
        fields: section.fields.filter(field => field.id !== fieldId)
      }));
      return { ...prev, sections: newSections };
    });
    setSelectedField(null);
  };

  const duplicateField = (fieldId) => {
    let fieldToDuplicate = null;
    formSchema.sections.forEach(section => {
      const found = section.fields.find(field => field.id === fieldId);
      if (found) fieldToDuplicate = found;
    });
    
    if (fieldToDuplicate) {
      const currentSection = formSchema.sections[currentSectionIndex];
      const duplicatedField = {
        ...fieldToDuplicate,
        id: generateFormId(),
        label: `${fieldToDuplicate.label} (Copy)`,
        order: currentSection.fields.length
      };
      
      setFormSchema(prev => {
        const newSections = [...prev.sections];
        newSections[currentSectionIndex] = {
          ...newSections[currentSectionIndex],
          fields: [...newSections[currentSectionIndex].fields, duplicatedField]
        };
        return { ...prev, sections: newSections };
      });
    }
  };

  const reorderFields = (dragIndex, hoverIndex) => {
    const currentSection = formSchema.sections[currentSectionIndex];
    const draggedField = currentSection.fields[dragIndex];
    const newFields = [...currentSection.fields];
    newFields.splice(dragIndex, 1);
    newFields.splice(hoverIndex, 0, draggedField);
    
    setFormSchema(prev => {
      const newSections = [...prev.sections];
      newSections[currentSectionIndex] = {
        ...newSections[currentSectionIndex],
        fields: newFields.map((field, index) => ({ ...field, order: index }))
      };
      return { ...prev, sections: newSections };
    });
  };

  const updateFormMeta = (updates) => {
    setFormSchema(prev => ({ ...prev, ...updates }));
  };

  const addSection = () => {
    const newSection = {
      id: generateFormId(),
      title: `Section ${formSchema.sections.length + 1}`,
      description: '',
      fields: []
    };
    
    setFormSchema(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
    setCurrentSectionIndex(formSchema.sections.length);
  };

  const updateSection = (sectionIndex, updates) => {
    setFormSchema(prev => {
      const newSections = [...prev.sections];
      newSections[sectionIndex] = { ...newSections[sectionIndex], ...updates };
      return { ...prev, sections: newSections };
    });
  };

  const deleteSection = (sectionIndex) => {
    if (formSchema.sections.length <= 1) return;
    
    setFormSchema(prev => ({
      ...prev,
      sections: prev.sections.filter((_, index) => index !== sectionIndex)
    }));
    
    if (currentSectionIndex >= sectionIndex && currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const getTotalFields = () => {
    return formSchema.sections.reduce((total, section) => total + section.fields.length, 0);
  };

  const handlePublish = () => {
    saveFormSchema(formSchema);
    navigate(`/form/${formSchema.id}`);
  };

  const handleDone = () => {
    saveFormSchema(formSchema);
    navigate('/forms');
  };

  const currentSection = formSchema.sections[currentSectionIndex];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Left Sidebar - Fields */}
      <FormFieldsSidebar onAddField={addField} />

      {/* Main Canvas Area */}
      <div className="flex flex-col flex-1">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <input
              type="text"
              value={formSchema.title}
              onChange={(e) => updateFormMeta({ title: e.target.value })}
              className="px-2 py-1 text-lg font-semibold bg-transparent border-none rounded outline-none focus:bg-gray-50"
              placeholder="Form Title"
            />
            <span className="text-sm text-gray-500">
              {getTotalFields()} field{getTotalFields() !== 1 ? 's' : ''} • {formSchema.sections.length} section{formSchema.sections.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowSectionManager(!showSectionManager)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                showSectionManager 
                  ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Sections
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                showPreview 
                  ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {showPreview ? 'Hide' : 'Show'} Preview
            </button>
            <button
              onClick={() => setShowExportModal(true)}
              className="px-4 py-2 text-sm font-medium text-white transition-colors rounded-lg bg-emerald-500 hover:bg-emerald-600"
            >
              Export
            </button>
            <button
              onClick={handlePublish}
              className="px-4 py-2 text-sm font-medium text-white transition-all rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              Publish & Share
            </button>
            <button
              onClick={handleDone}
              className="px-4 py-2 text-sm font-medium text-white transition-all rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
            >
              Done
            </button>
          </div>
        </div>

        {/* Form Description */}
        <div className="px-6 py-3 bg-white border-b border-gray-200">
          <textarea
            value={formSchema.description}
            onChange={(e) => updateFormMeta({ description: e.target.value })}
            placeholder="Add a description for your form..."
            className="w-full px-2 py-1 text-sm text-gray-600 bg-transparent border-none rounded outline-none resize-none focus:bg-gray-50"
            rows="2"
          />
        </div>

        {/* Multi-Step Toggle */}
        <div className="px-6 py-3 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="multiStep"
              checked={formSchema.isMultiStep}
              onChange={(e) => updateFormMeta({ isMultiStep: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="multiStep" className="text-sm font-medium text-gray-700">
              Enable multi-step form
            </label>
            {formSchema.isMultiStep && (
              <div className="flex items-center ml-4 space-x-2">
                <input
                  type="checkbox"
                  id="showProgressBar"
                  checked={formSchema.settings.showProgressBar}
                  onChange={(e) => updateFormMeta({ 
                    settings: { ...formSchema.settings, showProgressBar: e.target.checked }
                  })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="showProgressBar" className="text-sm text-gray-600">
                  Show progress bar
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Section Tabs */}
        {formSchema.sections.length > 1 && (
          <div className="px-6 bg-white border-b border-gray-200">
            <div className="flex space-x-1 overflow-x-auto">
              {formSchema.sections.map((section, index) => (
                <button
                  key={section.id}
                  onClick={() => setCurrentSectionIndex(index)}
                  className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    currentSectionIndex === index
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.title} ({section.fields.length})
                </button>
              ))}
              <button
                onClick={addSection}
                className="px-4 py-2 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600"
              >
                + Add Section
              </button>
            </div>
          </div>
        )}

        {/* Canvas and Preview */}
        <div className="flex flex-1 overflow-hidden">
          <FormCanvas
            formSchema={formSchema}
            currentSection={currentSection}
            currentSectionIndex={currentSectionIndex}
            selectedField={selectedField}
            onSelectField={setSelectedField}
            onUpdateField={updateField}
            onDeleteField={deleteField}
            onDuplicateField={duplicateField}
            onReorderFields={reorderFields}
            onUpdateSection={updateSection}
            className={showPreview ? 'w-1/2' : 'w-full'}
          />
          
          {showPreview && (
            <div className="w-1/2 border-l border-gray-200">
              <FormPreview formSchema={formSchema} />
            </div>
          )}
        </div>
      </div>

      {/* Section Manager Modal */}
      {showSectionManager && (
        <SectionManager
          formSchema={formSchema}
          currentSectionIndex={currentSectionIndex}
          onUpdateSection={updateSection}
          onDeleteSection={deleteSection}
          onAddSection={addSection}
          onSelectSection={setCurrentSectionIndex}
          onClose={() => setShowSectionManager(false)}
        />
      )}

      {/* Export Modal */}
      {showExportModal && (
        <FormExportModal
          formSchema={formSchema}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
};

export default FormBuilder;