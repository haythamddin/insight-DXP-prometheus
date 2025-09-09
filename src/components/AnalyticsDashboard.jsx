import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, AlertTriangle, CheckCircle, Clock, DollarSign, FileText } from 'lucide-react';
import PolicyConfiguration from './PolicyConfiguration';

const AnalyticsDashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');

  const kpiData = [
    {
      title: 'Total Applications',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: <FileText className="w-6 h-6" />,
      color: 'blue'
    },
    {
      title: 'Approval Rate',
      value: '78.3%',
      change: '+3.2%',
      trend: 'up',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'green'
    },
    {
      title: 'Avg Processing Time',
      value: '4.2 hrs',
      change: '-18.7%',
      trend: 'down',
      icon: <Clock className="w-6 h-6" />,
      color: 'purple'
    },
    {
      title: 'Revenue Impact',
      value: 'AED 12.4M',
      change: '+24.1%',
      trend: 'up',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'amber'
    }
  ];

  const riskDistribution = [
    { category: 'Low Risk', count: 1847, percentage: 64.9, color: 'bg-green-500' },
    { category: 'Medium Risk', count: 743, percentage: 26.1, color: 'bg-amber-500' },
    { category: 'High Risk', count: 257, percentage: 9.0, color: 'bg-red-500' }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'High Risk Application',
      company: 'Gulf Trading LLC',
      time: '2 hours ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'API Timeout',
      company: 'AECB Credit Check',
      time: '4 hours ago',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'Document Quality Alert',
      company: 'Emirates Steel Co.',
      time: '6 hours ago',
      severity: 'low'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-50 border-blue-200',
      green: 'text-green-600 bg-green-50 border-green-200',
      purple: 'text-purple-600 bg-purple-50 border-purple-200',
      amber: 'text-amber-600 bg-amber-50 border-amber-200'
    };
    return colors[color] || colors.blue;
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Operations Intelligence</h2>
            <p className="text-gray-600">
              Real-time analytics and insights for KYB operations and risk management
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg border ${getColorClasses(kpi.color)}`}>
                {kpi.icon}
              </div>
              <div className={`flex items-center text-sm font-medium ${
                kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`w-4 h-4 mr-1 ${
                  kpi.trend === 'down' ? 'transform rotate-180' : ''
                }`} />
                {kpi.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</div>
            <div className="text-sm text-gray-600">{kpi.title}</div>
          </div>
        ))}
      </div>

      {/* Charts and Analytics */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
          <div className="space-y-4">
            {riskDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="font-medium text-gray-900">{item.category}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-sm text-gray-600">{item.count} applications</div>
                  <div className="text-sm font-medium text-gray-900">{item.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <div className="flex rounded-lg overflow-hidden h-3">
              {riskDistribution.map((item, index) => (
                <div
                  key={index}
                  className={item.color}
                  style={{ width: `${item.percentage}%` }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Processing Timeline */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Processing Timeline</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Document Upload</div>
                <div className="text-sm text-gray-600">Avg: 2.3 minutes</div>
              </div>
              <div className="text-blue-600 font-semibold">98.7%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Data Extraction</div>
                <div className="text-sm text-gray-600">Avg: 45 seconds</div>
              </div>
              <div className="text-green-600 font-semibold">99.2%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">API Validation</div>
                <div className="text-sm text-gray-600">Avg: 1.8 minutes</div>
              </div>
              <div className="text-amber-600 font-semibold">96.4%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Risk Assessment</div>
                <div className="text-sm text-gray-600">Avg: 1.2 minutes</div>
              </div>
              <div className="text-purple-600 font-semibold">99.8%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts and Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.severity === 'high' ? 'text-red-600' :
                    alert.severity === 'medium' ? 'text-amber-600' : 'text-green-600'
                  }`} />
                  <div>
                    <div className="font-medium text-gray-900">{alert.type}</div>
                    <div className="text-sm text-gray-600">{alert.company}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                    {alert.severity.toUpperCase()}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Performance */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">API Response Time</span>
              <span className="font-medium text-green-600">1.2s avg</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">System Uptime</span>
              <span className="font-medium text-green-600">99.97%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '99%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Processing Capacity</span>
              <span className="font-medium text-blue-600">67% utilized</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '67%' }}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Policy Configuration Section */}
      <div className="mt-8">
        <PolicyConfiguration />
      </div>
    </div>
  );
};

export default AnalyticsDashboard;

