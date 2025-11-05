import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

const FieldPropertiesPanel = ({ field, onUpdate, onClose }) => {
  const [localField, setLocalField] = useState(field);

  const handleUpdate = (key, value) => {
    const updatedField = { ...localField, [key]: value };
    setLocalField(updatedField);
    onUpdate({ [key]: value });
  };

  const handleOptionAdd = () => {
    const newOptions = [...(localField.options || []), `Option ${(localField.options?.length || 0) + 1}`];
    handleUpdate('options', newOptions);
  };

  const handleOptionUpdate = (index, value) => {
    const newOptions = [...(localField.options || [])];
    newOptions[index] = value;
    handleUpdate('options', newOptions);
  };

  const handleOptionDelete = (index) => {
    const newOptions = localField.options?.filter((_, i) => i !== index) || [];
    handleUpdate('options', newOptions);
  };

  const showOptionsEditor = ['select', 'radio', 'checkbox'].includes(field.type);

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Field Properties</h3>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
          Field Type
        </div>
        <div className="text-sm text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
          {field.type}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Label
          </label>
          <input
            type="text"
            value={localField.label}
            onChange={(e) => handleUpdate('label', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Placeholder */}
        {['text', 'email', 'number', 'tel', 'url', 'textarea'].includes(field.type) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Placeholder
            </label>
            <input
              type="text"
              value={localField.placeholder || ''}
              onChange={(e) => handleUpdate('placeholder', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        )}

        {/* Default Value */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Default Value
          </label>
          <input
            type="text"
            value={localField.defaultValue || ''}
            onChange={(e) => handleUpdate('defaultValue', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Required */}
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="required"
            checked={localField.required || false}
            onChange={(e) => handleUpdate('required', e.target.checked)}
            className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="required" className="text-sm font-medium text-gray-700">
            Required field
          </label>
        </div>

        {/* Options Editor */}
        {showOptionsEditor && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Options
              </label>
              <button
                onClick={handleOptionAdd}
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Option
              </button>
            </div>
            
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {(localField.options || []).map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionUpdate(index, e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder={`Option ${index + 1}`}
                  />
                  <button
                    onClick={() => handleOptionDelete(index)}
                    className="p-1 text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Validation Rules */}
        {field.type === 'number' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Validation</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Value</label>
                <input
                  type="number"
                  value={localField.validation?.min || ''}
                  onChange={(e) => handleUpdate('validation', {
                    ...localField.validation,
                    min: e.target.value ? parseInt(e.target.value) : undefined
                  })}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Value</label>
                <input
                  type="number"
                  value={localField.validation?.max || ''}
                  onChange={(e) => handleUpdate('validation', {
                    ...localField.validation,
                    max: e.target.value ? parseInt(e.target.value) : undefined
                  })}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FieldPropertiesPanel;