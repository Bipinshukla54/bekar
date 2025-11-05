import React from 'react';
import { X, Plus, Trash2, Edit3, GripVertical } from 'lucide-react';

const SectionManager = ({
  formSchema,
  currentSectionIndex,
  onUpdateSection,
  onDeleteSection,
  onAddSection,
  onSelectSection,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Manage all Sections</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 transition-colors rounded-lg hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="space-y-4">
            {formSchema.sections.map((section, index) => (
              <div
                key={section.id}
                className={`border rounded-lg p-4 transition-all ${
                  currentSectionIndex === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded cursor-move">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={section.title}
                        onChange={(e) => onUpdateSection(index, { title: e.target.value })}
                        className="flex-1 px-2 py-1 text-lg font-medium bg-transparent border-none rounded outline-none focus:bg-white focus:border focus:border-blue-300"
                        placeholder="Section Title"
                      />
                      <div className="flex items-center ml-4 space-x-2">
                        <button
                          onClick={() => onSelectSection(index)}
                          className={`px-3 py-1 text-sm rounded transition-colors ${
                            currentSectionIndex === index
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {currentSectionIndex === index ? 'Current' : 'Select'}
                        </button>
                        {formSchema.sections.length > 1 && (
                          <button
                            onClick={() => onDeleteSection(index)}
                            className="p-1 text-red-500 transition-colors rounded hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <textarea
                      value={section.description}
                      onChange={(e) => onUpdateSection(index, { description: e.target.value })}
                      placeholder="Section description (optional)"
                      className="w-full px-2 py-1 text-sm text-gray-600 bg-transparent border-none rounded outline-none resize-none focus:bg-white focus:border focus:border-blue-300"
                      rows="2"
                    />
                    
                    <div className="text-xs text-gray-500">
                      {section.fields.length} field{section.fields.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onAddSection}
            className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-500 rounded-lg hover:bg-blue-600"
          >
            <Plus className="w-4 h-4" />
            <span>Add Section</span>
          </button>
          
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 transition-colors bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SectionManager;