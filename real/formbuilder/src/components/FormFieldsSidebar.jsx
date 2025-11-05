import React from 'react';
import { 
  Type, 
  Mail, 
  Hash, 
  Calendar, 
  AlignLeft, 
  CheckSquare, 
  Circle, 
  ChevronDown,
  Upload,
  Phone,
  MapPin
} from 'lucide-react';

const FormFieldsSidebar = ({ onAddField }) => {
  const fieldTypes = [
    { type: 'text', label: 'Text Input', icon: Type, description: 'Single line text input' },
    { type: 'email', label: 'Email', icon: Mail, description: 'Email address input' },
    { type: 'number', label: 'Number', icon: Hash, description: 'Numeric input field' },
    { type: 'tel', label: 'Phone', icon: Phone, description: 'Phone number input' },
    { type: 'url', label: 'URL', icon: MapPin, description: 'Website URL input' },
    { type: 'date', label: 'Date', icon: Calendar, description: 'Date picker input' },
    { type: 'textarea', label: 'Textarea', icon: AlignLeft, description: 'Multi-line text input' },
    { type: 'select', label: 'Dropdown', icon: ChevronDown, description: 'Select from options' },
    { type: 'radio', label: 'Radio Group', icon: Circle, description: 'Single choice from options' },
    { type: 'checkbox', label: 'Checkbox', icon: CheckSquare, description: 'Multiple checkboxes' },
    { type: 'file', label: 'File Upload', icon: Upload, description: 'File upload field' },
  ];

  return (
    <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Form Fields</h2>
        <p className="text-sm text-gray-500 mb-6">Drag or click to add fields to your form</p>
        
        <div className="space-y-3">
          {fieldTypes.map(({ type, label, icon: Icon, description }) => (
            <button
              key={type}
              onClick={() => onAddField(type)}
              className="w-full p-4 text-left bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-xl transition-all duration-200 group"
            >
              <div className="flex items-start space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-white group-hover:bg-blue-100 border border-gray-200 group-hover:border-blue-300 rounded-lg transition-colors">
                  <Icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-700">
                    {label}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormFieldsSidebar;