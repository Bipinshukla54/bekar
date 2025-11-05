import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Download, Share2, Zap, Shield, Smartphone } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Plus,
      title: 'Drag & Drop Builder',
      description: 'Intuitive form builder with drag-and-drop functionality'
    },
    {
      icon: Eye,
      title: 'Real-time Preview',
      description: 'See your form updates instantly as you build'
    },
    {
      icon: Download,
      title: 'Multiple Export Options',
      description: 'Export as JSON, HTML, or React components'
    },
    {
      icon: Share2,
      title: 'Shareable Links',
      description: 'Share your forms with unique, accessible URLs'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Built with performance and user experience in mind'
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      description: 'Works perfectly on desktop, tablet, and mobile'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
          Build <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">Beautiful Forms</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Create professional forms with our intuitive drag-and-drop builder. 
          No coding required - just drag, configure, and share.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/builder"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Start Building
          </Link>
          <Link
            to="/forms"
            className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-lg hover:border-gray-400 hover:bg-gray-50 transform hover:scale-105 transition-all duration-200"
          >
            View Examples
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 py-16">
        {features.map(({ icon: Icon, title, description }, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200"
          >
            <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl mb-6">
              <Icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 sm:p-12 text-center border border-blue-100">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Ready to get started?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of users who trust FormCraft for their form building needs.
        </p>
        <Link
          to="/builder"
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Your First Form
        </Link>
      </div>
    </div>
  );
};

export default Home;