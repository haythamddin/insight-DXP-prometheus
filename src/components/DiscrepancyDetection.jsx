import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Eye, Search, FileText } from 'lucide-react';

const DiscrepancyDetection = ({ extractedData, onComplete }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [discrepancies, setDiscrepancies] = useState([]);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  useEffect(() => {
    // Simulate discrepancy analysis
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
      setDiscrepancies([
        {
          id: 1,
          type: 'Address Mismatch',
          severity: 'Medium',
          description: 'Business Address mismatch between trade license and utility bill.',
          source1: 'Trade License',
          source2: 'Utility Bill',
          value1: 'Office 204, Business Bay, Dubai, UAE',
          value2: 'Office 205, Business Bay, Dubai, UAE',
          status: 'flagged',
          confidence: 85
        },
        {
          id: 2,
          type: 'Owner Information',
          severity: 'Low',
          description: 'Minor spelling variation in owner name between documents.',
          source1: 'Trade License',
          source2: 'Emirates ID',
          value1: 'Ahmed Al Mansouri',
          value2: 'Ahmed Al-Mansouri',
          status: 'partial_match',
          confidence: 92
        },
        {
          id: 3,
          type: 'Capital Information',
          severity: 'High',
          description: 'Significant discrepancy in paid-up capital between documents.',
          source1: 'Trade License',
          source2: 'Bank Statement',
          value1: 'AED 300,000',
          value2: 'AED 250,000',
          status: 'mismatch',
          confidence: 95
        }
      ]);
      setAnalysisComplete(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'match': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'partial_match': return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'mismatch': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'flagged': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default: return <Search className="w-5 h-5 text-gray-600" />;
    }
  };

  const handleContinue = () => {
    const analysisResults = {
      discrepancies,
      totalChecks: 15,
      flaggedItems: discrepancies.length,
      overallRisk: discrepancies.some(d => d.severity === 'High') ? 'High' : 
                   discrepancies.some(d => d.severity === 'Medium') ? 'Medium' : 'Low'
    };
    
    onComplete(analysisResults);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Discrepancy Detection</h2>
        <p className="text-gray-600">
          Cross-referencing extracted data across multiple documents to identify inconsistencies
        </p>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing ? (
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Documents</h3>
          <p className="text-gray-600">
            Cross-referencing data fields across all uploaded documents...
          </p>
        </div>
      ) : (
        <>
          {/* Analysis Summary */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis Summary</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">15</div>
                <div className="text-sm text-gray-600">Fields Checked</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">12</div>
                <div className="text-sm text-gray-600">Perfect Matches</div>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-lg">
                <div className="text-2xl font-bold text-amber-600">{discrepancies.length}</div>
                <div className="text-sm text-gray-600">Discrepancies Found</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {discrepancies.filter(d => d.severity === 'High').length}
                </div>
                <div className="text-sm text-gray-600">High Priority</div>
              </div>
            </div>
          </div>

          {/* Discrepancy Details */}
          {discrepancies.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Detected Discrepancies</h3>
              <div className="space-y-4">
                {discrepancies.map((discrepancy) => (
                  <div key={discrepancy.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        {getStatusIcon(discrepancy.status)}
                        <div className="ml-3">
                          <h4 className="font-medium text-gray-900">{discrepancy.type}</h4>
                          <p className="text-sm text-gray-600">{discrepancy.description}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(discrepancy.severity)}`}>
                        {discrepancy.severity} Risk
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="p-3 bg-gray-50 rounded">
                        <div className="flex items-center mb-2">
                          <FileText className="w-4 h-4 text-gray-600 mr-2" />
                          <span className="text-sm font-medium text-gray-700">{discrepancy.source1}</span>
                        </div>
                        <div className="text-sm text-gray-900">{discrepancy.value1}</div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded">
                        <div className="flex items-center mb-2">
                          <FileText className="w-4 h-4 text-gray-600 mr-2" />
                          <span className="text-sm font-medium text-gray-700">{discrepancy.source2}</span>
                        </div>
                        <div className="text-sm text-gray-900">{discrepancy.value2}</div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Confidence: {discrepancy.confidence}%
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Field Validation Matrix */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Field Validation Matrix</h3>
            <div className="grid grid-cols-4 gap-2 text-sm">
              <div className="font-medium text-gray-700">Field</div>
              <div className="font-medium text-gray-700">Trade License</div>
              <div className="font-medium text-gray-700">Bank Statement</div>
              <div className="font-medium text-gray-700">Emirates ID</div>
              
              {[
                ['Company Name', 'match', 'match', 'match'],
                ['Owner Name', 'partial_match', 'match', 'partial_match'],
                ['Address', 'mismatch', 'match', 'match'],
                ['Capital', 'mismatch', 'mismatch', 'match'],
                ['License Number', 'match', 'match', 'match']
              ].map(([field, ...statuses], index) => (
                <React.Fragment key={index}>
                  <div className="py-2 text-gray-900">{field}</div>
                  {statuses.map((status, i) => (
                    <div key={i} className="py-2 flex items-center">
                      {getStatusIcon(status)}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-end">
            <button
              onClick={handleContinue}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to API Validation
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DiscrepancyDetection;

