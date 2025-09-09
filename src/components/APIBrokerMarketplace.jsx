import React, { useState } from 'react';
import { Search, Settings, Shield, Building2, CreditCard, Globe, CheckCircle, Plus } from 'lucide-react';

const APIBrokerMarketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All', icon: null },
    { id: 'aml-sanctions', name: 'AML & Sanctions', icon: <Shield className="w-4 h-4" /> },
    { id: 'open-banking', name: 'Open Banking', icon: <Building2 className="w-4 h-4" /> },
    { id: 'government-registry', name: 'Government Registry', icon: <Building2 className="w-4 h-4" /> },
    { id: 'corporate-registry', name: 'Corporate Registry', icon: <Building2 className="w-4 h-4" /> },
    { id: 'risk-credit', name: 'Risk & Credit', icon: <CreditCard className="w-4 h-4" /> }
  ];

  const apiProviders = [
    {
      id: 1,
      name: 'ComplAdvantage',
      category: 'aml-sanctions',
      categoryLabel: 'AML & Sanctions',
      description: 'Real-time AML and sanctions screening with global coverage',
      status: 'available',
      region: 'Global',
      icon: <Shield className="w-8 h-8 text-red-500" />,
      bgColor: 'bg-red-50',
      categoryColor: 'bg-red-100 text-red-700'
    },
    {
      id: 2,
      name: 'LexisNexis Risk',
      category: 'aml-sanctions',
      categoryLabel: 'AML & Sanctions',
      description: 'Comprehensive risk intelligence and compliance solutions',
      status: 'connected',
      region: 'Global',
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      bgColor: 'bg-blue-50',
      categoryColor: 'bg-red-100 text-red-700'
    },
    {
      id: 3,
      name: 'Tink',
      category: 'open-banking',
      categoryLabel: 'Open Banking',
      description: 'European open banking platform for financial data access',
      status: 'available',
      region: 'Europe',
      icon: <Building2 className="w-8 h-8 text-blue-500" />,
      bgColor: 'bg-blue-50',
      categoryColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: 4,
      name: 'SaltEdge',
      category: 'open-banking',
      categoryLabel: 'Open Banking',
      description: 'Global open banking and financial data connectivity',
      status: 'available',
      region: 'Global',
      icon: <Globe className="w-8 h-8 text-gray-600" />,
      bgColor: 'bg-gray-50',
      categoryColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: 5,
      name: 'UAE DED',
      category: 'government-registry',
      categoryLabel: 'Government Registry',
      description: 'Dubai Economic Department business registration lookup',
      status: 'connected',
      region: 'UAE',
      icon: <Building2 className="w-8 h-8 text-green-600" />,
      bgColor: 'bg-green-50',
      categoryColor: 'bg-green-100 text-green-700'
    },
    {
      id: 6,
      name: 'Ministry of Economy',
      category: 'government-registry',
      categoryLabel: 'Government Registry',
      description: 'UAE federal business registry and commercial licensing',
      status: 'available',
      region: 'UAE',
      icon: <Building2 className="w-8 h-8 text-gray-700" />,
      bgColor: 'bg-gray-50',
      categoryColor: 'bg-green-100 text-green-700'
    }
  ];

  const filteredAPIs = apiProviders.filter(api => {
    const matchesCategory = selectedCategory === 'all' || api.category === selectedCategory;
    const matchesSearch = api.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         api.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusBadge = (status) => {
    if (status === 'connected') {
      return (
        <div className="flex items-center space-x-1 text-blue-600">
          <CheckCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Connected</span>
        </div>
      );
    }
    return (
      <div className="flex items-center space-x-1 text-green-600">
        <Plus className="w-4 h-4" />
        <span className="text-sm font-medium">Available</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">API Marketplace</h2>
          <p className="text-slate-600 mt-1">Connect to verified data providers and services</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search API providers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option>All</option>
        </select>
        <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option>All</option>
        </select>
        <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option>All</option>
        </select>
      </div>

      {/* Category Tabs - Fixed/Sticky */}
      <div className="sticky top-20 z-10 bg-white/95 backdrop-blur-sm py-4 border-b border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {category.icon}
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* API Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAPIs.map((api) => (
          <div key={api.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${api.bgColor}`}>
                  {api.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{api.name}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${api.categoryColor}`}>
                    {api.categoryLabel}
                  </span>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
              {api.description}
            </p>

            {/* Status and Region */}
            <div className="flex items-center justify-between mb-4">
              {getStatusBadge(api.status)}
              <span className="text-sm text-slate-500">{api.region}</span>
            </div>

            {/* Action Button */}
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add to Workflow</span>
            </button>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAPIs.length === 0 && (
        <div className="text-center py-12">
          <div className="text-slate-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">No APIs found</h3>
          <p className="text-slate-600">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default APIBrokerMarketplace;

