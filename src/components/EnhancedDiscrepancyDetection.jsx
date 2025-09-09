import React, { useState, useEffect, useCallback } from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, Eye, FileText, Building, CreditCard, MapPin, User, Calendar, DollarSign } from 'lucide-react';

const EnhancedDiscrepancyDetection = ({ extractedData, onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [selectedField, setSelectedField] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  // Mock extracted data from different documents
  const documentComparison = {
    'Business Name': {
      'Trade License': { value: 'Al Noor Trading LLC', confidence: 0.98 },
      'Bank Statement': { value: 'Al Noor Trading L.L.C', confidence: 0.95 },
      'MOA': { value: 'Al Noor Trading LLC', confidence: 0.99 },
      'Emirates ID': { value: 'N/A', confidence: 0.0 },
      status: 'partial_match',
      discrepancy: 'Minor formatting differences in business name across documents'
    },
    'License Number': {
      'Trade License': { value: 'CN-1234567', confidence: 0.99 },
      'Bank Statement': { value: 'CN-1234567', confidence: 0.92 },
      'MOA': { value: 'CN-1234567', confidence: 0.96 },
      'Emirates ID': { value: 'N/A', confidence: 0.0 },
      status: 'match',
      discrepancy: null
    },
    'Business Address': {
      'Trade License': { value: 'Office 1205, Business Bay Tower, Dubai', confidence: 0.97 },
      'Bank Statement': { value: 'Office 1205, Business Bay Tower, Dubai, UAE', confidence: 0.94 },
      'MOA': { value: 'Office 1205, Business Bay Tower, Dubai', confidence: 0.98 },
      'Emirates ID': { value: 'N/A', confidence: 0.0 },
      status: 'partial_match',
      discrepancy: 'Minor address formatting differences'
    },
    'Owner Name': {
      'Trade License': { value: 'Ahmed Mohammed Al Rashid', confidence: 0.96 },
      'Bank Statement': { value: 'A.M. Al Rashid', confidence: 0.89 },
      'MOA': { value: 'Ahmed Mohammed Al Rashid', confidence: 0.98 },
      'Emirates ID': { value: 'Ahmed Mohammed Al Rashid', confidence: 0.99 },
      status: 'partial_match',
      discrepancy: 'Owner name abbreviated in bank statement'
    },
    'Emirates ID Number': {
      'Trade License': { value: '784-1985-1234567-8', confidence: 0.95 },
      'Bank Statement': { value: 'N/A', confidence: 0.0 },
      'MOA': { value: '784-1985-1234567-8', confidence: 0.97 },
      'Emirates ID': { value: '784-1985-1234567-8', confidence: 0.99 },
      status: 'match',
      discrepancy: null
    },
    'Establishment Date': {
      'Trade License': { value: '15/03/2019', confidence: 0.98 },
      'Bank Statement': { value: 'Account opened: 22/03/2019', confidence: 0.91 },
      'MOA': { value: '15/03/2019', confidence: 0.99 },
      'Emirates ID': { value: 'N/A', confidence: 0.0 },
      status: 'mismatch',
      discrepancy: 'Establishment date differs from bank account opening date'
    },
    'Share Capital': {
      'Trade License': { value: 'AED 300,000', confidence: 0.97 },
      'Bank Statement': { value: 'N/A', confidence: 0.0 },
      'MOA': { value: 'AED 300,000', confidence: 0.99 },
      'Emirates ID': { value: 'N/A', confidence: 0.0 },
      status: 'match',
      discrepancy: null
    }
  };

  const discrepancyLog = [
    {
      id: 1,
      type: 'mismatch',
      field: 'Establishment Date',
      description: 'Company establishment date (15/03/2019) differs from bank account opening date (22/03/2019)',
      impact: 'Medium',
      recommendation: 'Verify actual business commencement date with additional documentation'
    },
    {
      id: 2,
      type: 'partial_match',
      field: 'Business Name',
      description: 'Minor formatting differences in business name across documents (LLC vs L.L.C)',
      impact: 'Low',
      recommendation: 'Standard formatting variation - no action required'
    },
    {
      id: 3,
      type: 'partial_match',
      field: 'Owner Name',
      description: 'Owner name abbreviated in bank statement (A.M. Al Rashid vs Ahmed Mohammed Al Rashid)',
      impact: 'Low',
      recommendation: 'Common abbreviation practice - cross-reference with Emirates ID confirmed'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'match': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'partial_match': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'mismatch': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'match': return <CheckCircle className="w-4 h-4" />;
      case 'partial_match': return <AlertCircle className="w-4 h-4" />;
      case 'mismatch': return <AlertTriangle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getFieldIcon = (field) => {
    switch (field) {
      case 'Business Name': return <Building className="w-5 h-5" />;
      case 'License Number': return <FileText className="w-5 h-5" />;
      case 'Business Address': return <MapPin className="w-5 h-5" />;
      case 'Owner Name': return <User className="w-5 h-5" />;
      case 'Emirates ID Number': return <CreditCard className="w-5 h-5" />;
      case 'Establishment Date': return <Calendar className="w-5 h-5" />;
      case 'Share Capital': return <DollarSign className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.95) return 'text-emerald-600 bg-emerald-50';
    if (confidence >= 0.90) return 'text-blue-600 bg-blue-50';
    if (confidence >= 0.80) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  if (isProcessing) {
    return (
      <div className="enterprise-card p-8">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Cross-Referencing Documents</h3>
          <p className="text-slate-600 mb-4">
            Analyzing extracted data across all uploaded documents for discrepancies...
          </p>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Discrepancy Detection</h2>
            <p className="text-slate-600">
              Cross-reference validation of extracted data across all uploaded documents
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-slate-900">
              {Object.values(documentComparison).filter(field => field.status === 'match').length}/
              {Object.keys(documentComparison).length}
            </div>
            <div className="text-sm text-slate-600">Fields Matched</div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-emerald-600">
                {Object.values(documentComparison).filter(field => field.status === 'match').length}
              </div>
              <div className="text-sm text-slate-600">Perfect Matches</div>
            </div>
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-amber-600">
                {Object.values(documentComparison).filter(field => field.status === 'partial_match').length}
              </div>
              <div className="text-sm text-slate-600">Partial Matches</div>
            </div>
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
        </div>
        
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-600">
                {Object.values(documentComparison).filter(field => field.status === 'mismatch').length}
              </div>
              <div className="text-sm text-slate-600">Mismatches</div>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Table */}
      <div className="enterprise-card overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Field-by-Field Comparison</h3>
          <p className="text-sm text-slate-600 mt-1">
            Extracted values across all documents with confidence scores
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Field</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Trade License</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Bank Statement</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">MOA</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Emirates ID</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Status</th>
                <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(documentComparison).map(([field, data]) => (
                <tr key={field} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 border-b border-slate-100">
                    <div className="flex items-center space-x-3">
                      <div className="text-slate-600">
                        {getFieldIcon(field)}
                      </div>
                      <span className="font-medium text-slate-900">{field}</span>
                    </div>
                  </td>
                  
                  {['Trade License', 'Bank Statement', 'MOA', 'Emirates ID'].map((docType) => (
                    <td key={docType} className="p-4 border-b border-slate-100">
                      <div className="space-y-2">
                        <div className={`text-sm font-medium ${
                          data[docType].confidence === 0 ? 'text-slate-400' : 'text-slate-900'
                        }`}>
                          {data[docType].value}
                        </div>
                        {data[docType].confidence > 0 && (
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            getConfidenceColor(data[docType].confidence)
                          }`}>
                            {Math.round(data[docType].confidence * 100)}% confidence
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                  
                  <td className="p-4 border-b border-slate-100">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                      getStatusColor(data.status)
                    }`}>
                      {getStatusIcon(data.status)}
                      <span className="ml-2 capitalize">{data.status.replace('_', ' ')}</span>
                    </div>
                  </td>
                  
                  <td className="p-4 border-b border-slate-100">
                    <button
                      onClick={() => setSelectedField(field)}
                      className="enterprise-button-secondary text-sm px-3 py-1"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Discrepancy Log */}
      <div className="enterprise-card">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Discrepancy Analysis</h3>
          <p className="text-sm text-slate-600 mt-1">
            Detailed analysis of identified discrepancies and recommendations
          </p>
        </div>
        
        <div className="p-6 space-y-4">
          {discrepancyLog.map((item) => (
            <div key={item.id} className={`p-4 rounded-lg border-l-4 ${
              item.type === 'mismatch' ? 'border-red-500 bg-red-50' :
              item.type === 'partial_match' ? 'border-amber-500 bg-amber-50' :
              'border-emerald-500 bg-emerald-50'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`font-semibold ${
                      item.type === 'mismatch' ? 'text-red-800' :
                      item.type === 'partial_match' ? 'text-amber-800' :
                      'text-emerald-800'
                    }`}>
                      {item.field}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.impact === 'High' ? 'bg-red-100 text-red-700' :
                      item.impact === 'Medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {item.impact} Impact
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 mb-2">{item.description}</p>
                  <p className="text-sm text-slate-600 italic">
                    <strong>Recommendation:</strong> {item.recommendation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Field Details Modal */}
      {selectedField && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-900">
                  {selectedField} - Detailed Analysis
                </h3>
                <button
                  onClick={() => setSelectedField(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(documentComparison[selectedField])
                  .filter(([key]) => !['status', 'discrepancy'].includes(key))
                  .map(([docType, data]) => (
                    <div key={docType} className="enterprise-card p-4">
                      <h4 className="font-semibold text-slate-900 mb-2">{docType}</h4>
                      <div className="space-y-2">
                        <div className="text-sm text-slate-700">
                          <strong>Value:</strong> {data.value}
                        </div>
                        <div className="text-sm text-slate-700">
                          <strong>Confidence:</strong> {Math.round(data.confidence * 100)}%
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              data.confidence >= 0.95 ? 'bg-emerald-500' :
                              data.confidence >= 0.90 ? 'bg-blue-500' :
                              data.confidence >= 0.80 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${data.confidence * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              
              {documentComparison[selectedField].discrepancy && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-800 mb-2">Discrepancy Details</h4>
                  <p className="text-sm text-amber-700">
                    {documentComparison[selectedField].discrepancy}
                  </p>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={() => setSelectedField(null)}
                className="enterprise-button-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Analysis complete. {discrepancyLog.length} discrepancies identified.
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="enterprise-button-secondary"
          >
            {showDetails ? 'Hide' : 'Show'} Technical Details
          </button>
          <button
            onClick={() => {
              if (hasCompleted) {
                console.log('EnhancedDiscrepancyDetection: Execution blocked - already completed');
                return; // Prevent double execution
              }
              
              console.log('EnhancedDiscrepancyDetection: Starting completion');
              setHasCompleted(true);
              
              // Add delay to prevent rapid successive calls
              setTimeout(() => {
                onComplete({
                  discrepancies: discrepancyLog,
                  fieldComparison: documentComparison,
                  summary: {
                    totalFields: Object.keys(documentComparison).length,
                    matches: Object.values(documentComparison).filter(field => field.status === 'match').length,
                    partialMatches: Object.values(documentComparison).filter(field => field.status === 'partial_match').length,
                    mismatches: Object.values(documentComparison).filter(field => field.status === 'mismatch').length
                  }
                });
              }, 100);
            }}
            className="enterprise-button-primary"
          >
            Continue to API Validation
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDiscrepancyDetection;

