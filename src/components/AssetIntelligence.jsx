import React, { useState } from 'react';
import { Building2, MapPin, DollarSign, TrendingUp, Eye, Search, Filter, Download } from 'lucide-react';

const AssetIntelligence = () => {
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const assetData = [
    {
      id: 1,
      name: 'Dubai Marina Tower',
      type: 'Commercial Property',
      owner: 'Al Noor Trading LLC',
      value: 'AED 45.2M',
      location: 'Dubai Marina, Dubai',
      status: 'Active',
      riskScore: 23,
      lastValuation: '2024-06-15',
      occupancy: '92%',
      details: {
        area: '12,450 sqm',
        floors: 25,
        yearBuilt: 2018,
        tenants: 47,
        monthlyRevenue: 'AED 380K'
      }
    },
    {
      id: 2,
      name: 'Industrial Warehouse Complex',
      type: 'Industrial Property',
      owner: 'Emirates Steel Co.',
      value: 'AED 28.7M',
      location: 'Jebel Ali, Dubai',
      status: 'Under Review',
      riskScore: 67,
      lastValuation: '2024-05-20',
      occupancy: '78%',
      details: {
        area: '8,900 sqm',
        floors: 2,
        yearBuilt: 2015,
        tenants: 12,
        monthlyRevenue: 'AED 195K'
      }
    },
    {
      id: 3,
      name: 'Retail Shopping Center',
      type: 'Retail Property',
      owner: 'Gulf Trading LLC',
      value: 'AED 67.8M',
      location: 'Business Bay, Dubai',
      status: 'Active',
      riskScore: 34,
      lastValuation: '2024-07-10',
      occupancy: '96%',
      details: {
        area: '15,600 sqm',
        floors: 3,
        yearBuilt: 2020,
        tenants: 89,
        monthlyRevenue: 'AED 520K'
      }
    }
  ];

  const filteredAssets = assetData.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || asset.type.toLowerCase().includes(filterType.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const getRiskColor = (score) => {
    if (score <= 30) return 'text-green-600 bg-green-50 border-green-200';
    if (score <= 60) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRiskLabel = (score) => {
    if (score <= 30) return 'Low Risk';
    if (score <= 60) return 'Medium Risk';
    return 'High Risk';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-50 border-green-200';
      case 'Under Review': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Inactive': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Asset Intelligence</h2>
            <p className="text-gray-600">
              Comprehensive asset tracking, valuation, and risk assessment for corporate portfolios
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">247</div>
              <div className="text-sm text-gray-600">Total Assets</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">AED 2.4B</div>
              <div className="text-sm text-gray-600">Total Value</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">+12.3%</div>
              <div className="text-sm text-gray-600">YoY Growth</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">87%</div>
              <div className="text-sm text-gray-600">Avg Occupancy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assets by name or owner..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="all">All Types</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="retail">Retail</option>
              <option value="residential">Residential</option>
            </select>
          </div>
        </div>

        {/* Asset List */}
        <div className="space-y-4">
          {filteredAssets.map((asset) => (
            <div key={asset.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{asset.name}</h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(asset.status)}`}>
                      {asset.status}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(asset.riskScore)}`}>
                      {getRiskLabel(asset.riskScore)}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Type:</span> {asset.type}
                    </div>
                    <div>
                      <span className="font-medium">Owner:</span> {asset.owner}
                    </div>
                    <div>
                      <span className="font-medium">Value:</span> {asset.value}
                    </div>
                    <div>
                      <span className="font-medium">Occupancy:</span> {asset.occupancy}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    {asset.location}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedAsset(asset)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Asset Details Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">{selectedAsset.name}</h3>
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Asset Type</div>
                  <div className="font-medium text-gray-900">{selectedAsset.type}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Current Value</div>
                  <div className="font-medium text-gray-900">{selectedAsset.value}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Owner</div>
                  <div className="font-medium text-gray-900">{selectedAsset.owner}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Last Valuation</div>
                  <div className="font-medium text-gray-900">{selectedAsset.lastValuation}</div>
                </div>
              </div>

              {/* Detailed Info */}
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Property Details</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Total Area</div>
                    <div className="font-medium text-gray-900">{selectedAsset.details.area}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Number of Floors</div>
                    <div className="font-medium text-gray-900">{selectedAsset.details.floors}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Year Built</div>
                    <div className="font-medium text-gray-900">{selectedAsset.details.yearBuilt}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Number of Tenants</div>
                    <div className="font-medium text-gray-900">{selectedAsset.details.tenants}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Monthly Revenue</div>
                    <div className="font-medium text-gray-900">{selectedAsset.details.monthlyRevenue}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Occupancy Rate</div>
                    <div className="font-medium text-gray-900">{selectedAsset.occupancy}</div>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Risk Assessment</h4>
                <div className="flex items-center space-x-4">
                  <div className={`px-4 py-2 rounded-lg border ${getRiskColor(selectedAsset.riskScore)}`}>
                    <div className="text-sm font-medium">Risk Score</div>
                    <div className="text-lg font-bold">{selectedAsset.riskScore}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-600 mb-2">{getRiskLabel(selectedAsset.riskScore)}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          selectedAsset.riskScore <= 30 ? 'bg-green-500' :
                          selectedAsset.riskScore <= 60 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${selectedAsset.riskScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetIntelligence;

