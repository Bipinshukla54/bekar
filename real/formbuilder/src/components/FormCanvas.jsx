import React from 'react';
import DraggableFormField from './DraggableFormField';
import FieldPropertiesPanel from './FieldPropertiesPanel';
import { Plus } from 'lucide-react';

const FormCanvas = ({
  formSchema,
  currentSection,
  currentSectionIndex,
  selectedField,
  onSelectField,
  onUpdateField,
  onDeleteField,
  onDuplicateField,
  onReorderFields,
  onUpdateSection,
  className = ''
}) => {
  const selectedFieldData = currentSection?.fields.find(field => field.id === selectedField);

  return (
    <div className={`flex ${className}`}>
      {/* Main Canvas */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Section Header */}
        {formSchema.sections.length > 1 && (
          <div className="p-4 mb-6 bg-white border border-gray-200 rounded-lg">
            <input
              type="text"
              value={currentSection?.title || ''}
              onChange={(e) => onUpdateSection(currentSectionIndex, { title: e.target.value })}
              className="w-full px-2 py-1 text-xl font-semibold bg-transparent border-none rounded outline-none focus:bg-gray-50"
              placeholder="Section Title"
            />
            <textarea
              value={currentSection?.description || ''}
              onChange={(e) => onUpdateSection(currentSectionIndex, { description: e.target.value })}
              placeholder="Section description (optional)"
              className="w-full px-2 py-1 mt-2 text-sm text-gray-600 bg-transparent border-none rounded outline-none resize-none focus:bg-gray-50"
              rows="2"
            />
          </div>
        )}
        
        {!currentSection || currentSection.fields.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="py-16 text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="mb-2 text-lg font-medium text-gray-900">
                {formSchema.sections.length > 1 ? `No fields in ${currentSection?.title || 'this section'} yet` : 'No fields added yet'}
              </h3>
              <p className="max-w-sm mx-auto text-gray-500">
                Start building your form by adding fields from the sidebar on the left.
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-4">
            {currentSection.fields.map((field, index) => (
              <DraggableFormField
                key={field.id}
                field={field}
                index={index}
                isSelected={selectedField === field.id}
                onSelect={onSelectField}
                onDelete={onDeleteField}
                onDuplicate={onDuplicateField}
                onMove={onReorderFields}
              />
            ))}
          </div>
        )}
      </div>

      {/* Properties Panel */}
      {selectedFieldData && (
        <div className="bg-white border-l border-gray-200 w-80">
          <FieldPropertiesPanel
            field={selectedFieldData}
            onUpdate={(updates) => onUpdateField(selectedFieldData.id, updates)}
            onClose={() => onSelectField(null)}
          />
        </div>
      )}
    </div>
  );
};

export default FormCanvas;