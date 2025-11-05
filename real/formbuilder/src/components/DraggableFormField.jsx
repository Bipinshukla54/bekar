import React from 'react';
import FormField from './FormField';
import { Trash2, Copy, GripVertical, Settings } from 'lucide-react';

const DraggableFormField = ({
  field,
  index,
  isSelected,
  onSelect,
  onDelete,
  onDuplicate,
  onMove
}) => {
  return (
    <div
      className={`relative group rounded-lg border-2 transition-all duration-200 ${
        isSelected
          ? 'border-blue-500 bg-blue-50/50 shadow-md'
          : 'border-gray-200 hover:border-gray-300 bg-white'
      }`}
      onClick={() => onSelect(field.id)}
    >
      {/* Field Actions */}
      <div className={`absolute -top-3 right-3 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity ${isSelected ? 'opacity-100' : ''}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(field.id);
          }}
          className="p-1 bg-white border border-gray-300 rounded text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-colors"
          title="Edit field"
        >
          <Settings className="w-3 h-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDuplicate(field.id);
          }}
          className="p-1 bg-white border border-gray-300 rounded text-gray-500 hover:text-emerald-600 hover:border-emerald-300 transition-colors"
          title="Duplicate field"
        >
          <Copy className="w-3 h-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(field.id);
          }}
          className="p-1 bg-white border border-gray-300 rounded text-gray-500 hover:text-red-600 hover:border-red-300 transition-colors"
          title="Delete field"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>

      {/* Drag Handle */}
      <div className={`absolute -left-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${isSelected ? 'opacity-100' : ''}`}>
        <div className="p-1 bg-white border border-gray-300 rounded cursor-move">
          <GripVertical className="w-3 h-3 text-gray-400" />
        </div>
      </div>

      {/* Field Content */}
      <div className="p-4">
        <FormField field={field} disabled />
      </div>
    </div>
  );
};

export default DraggableFormField;