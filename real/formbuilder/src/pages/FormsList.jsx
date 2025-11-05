import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllForms, deleteFormSchema } from '../utils/storage';
import { Plus, Edit, Trash2, Eye, Share2, Copy, Check } from 'lucide-react';

const FormsList = () => {
  const [forms, setForms] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = () => {
    const allForms = getAllForms();
    setForms(allForms);
  };

  const handleDelete = (formId) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      deleteFormSchema(formId);
      loadForms();
    }
  };

  const handleCopyLink = async (formId) => {
    const link = `${window.location.origin}/form/${formId}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(formId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  if (forms.length === 0) {
    return (
      <div className="min-h-screen py-12 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="mb-4 text-2xl font-bold text-gray-900">No forms created yet</h1>
            <p className="max-w-md mx-auto mb-8 text-gray-600">
              Start building your first form with our intuitive drag-and-drop builder.
            </p>
            <Link
              to="/builder"
              className="inline-flex items-center px-6 py-3 font-medium text-white transition-all duration-200 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Form
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Forms</h1>
            <p className="mt-1 text-gray-600">
              Manage and share your created forms
            </p>
          </div>
          <Link
            to="/builder"
            className="flex items-center px-6 py-3 font-medium text-white transition-all duration-200 rounded-lg shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Form
          </Link>
        </div>

        {/* Forms Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <div
              key={form.id}
              className="p-6 transition-all duration-200 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {form.title}
                  </h3>
                  {form.description && (
                    <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                      {form.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center mb-6 text-sm text-gray-500">
                <span>
                  {form.sections ? 
                    form.sections.reduce((total, section) => total + section.fields.length, 0) : 
                    (form.fields ? form.fields.length : 0)
                  } field{(form.sections ? 
                    form.sections.reduce((total, section) => total + section.fields.length, 0) : 
                    (form.fields ? form.fields.length : 0)
                  ) !== 1 ? 's' : ''}
                  {form.sections && form.sections.length > 1 && (
                    <> • {form.sections.length} section{form.sections.length !== 1 ? 's' : ''}</>
                  )}
                  {form.isMultiStep && <> • Multi-step</>}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Link
                  to={`/builder/${form.id}`}
                  className="flex items-center justify-center flex-1 px-3 py-2 text-blue-600 transition-colors rounded-lg bg-blue-50 hover:bg-blue-100"
                  title="Edit form"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Edit</span>
                </Link>

                <Link
                  to={`/form/${form.id}`}
                  target="_blank"
                  className="flex items-center justify-center flex-1 px-3 py-2 transition-colors rounded-lg text-emerald-600 bg-emerald-50 hover:bg-emerald-100"
                  title="Preview form"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">View</span>
                </Link>

                <button
                  onClick={() => handleCopyLink(form.id)}
                  className="flex items-center justify-center px-3 py-2 text-gray-600 transition-colors rounded-lg bg-gray-50 hover:bg-gray-100"
                  title="Copy share link"
                >
                  {copiedId === form.id ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>

                <button
                  onClick={() => handleDelete(form.id)}
                  className="flex items-center justify-center px-3 py-2 text-red-600 transition-colors rounded-lg bg-red-50 hover:bg-red-100"
                  title="Delete form"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormsList;