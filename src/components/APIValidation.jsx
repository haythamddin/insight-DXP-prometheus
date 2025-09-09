import React, { useState, useEffect, useCallback } from 'react';
import { Globe, CheckCircle, XCircle, AlertTriangle, Shield, CreditCard, Building, Flag } from 'lucide-react';

const APIValidation = ({ extractedData, discrepancyResults, onComplete }) => {
  const [isValidating, setIsValidating] = useState(true);
  const [validationResults, setValidationResults] = useState({});
  const [currentAPI, setCurrentAPI] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);

  const apiSources = [
    { name: 'Ministry of Economy (MoE)', status: 'validating', icon: <Building className="w-5 h-5" /> },
    { name: 'Department of Economic Development (DED)', status: 'pending', icon: <Building className="w-5 h-5" /> },
    { name: 'Al Etihad Credit Bureau (AECB)', status: 'pending', icon: <CreditCard className="w-5 h-5" /> },
    { name: 'AML Screening Database', status: 'pending', icon: <Shield className="w-5 h-5" /> },
    { name: 'Sanctions Screening', status: 'pending', icon: <Flag className="w-5 h-5" /> }
  ];

  useEffect(() => {
    // Simulate API validation process
    const timer = setTimeout(() => {
      setIsValidating(false);
      setValidationResults({
        moe: {
          status: 'verified',
          confidence: 100,
          data: {
            companyName: 'Al Noor Trading LLC',
            licenseStatus: 'Active',
            licenseExpiry: '2025-03-15',
            businessActivity: 'General Trading'
          },
          responseTime: '1.2s'
        },
        ded: {
          status: 'verified',
          confidence: 98,
          data: {
            tradeNumber: 'CN-1234567',
            establishmentDate: '2019-03-15',
            ownershipStructure: 'Verified'
          },
          responseTime: '0.8s'
        },
        aecb: {
          status: 'flagged',
          confidence: 85,
          data: {
            creditScore: 720,
            creditGrade: 'B+',
            returnedCheques: 2,
            creditFacilities: 3,
            outstandingBalance: 'AED 125,000',
            paymentBehavior: '85% on-time'
          },
          responseTime: '2.1s',
          flags: ['Returned cheques in last 12 months', 'High outstanding balance']
        },
        aml: {
          status: 'clear',
          confidence: 95,
          data: {
            riskLevel: 'Low',
            pep: false,
            sanctionsMatch: false,
            adverseMedia: false
          },
          responseTime: '1.5s'
        },
        sanctions: {
          status: 'clear',
          confidence: 100,
          data: {
            sanctionsMatch: false,
            watchlistMatch: false,
            lastUpdated: '2024-08-24'
          },
          responseTime: '0.9s'
        }
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'clear': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'flagged': return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <Globe className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-50 border-green-200';
      case 'clear': return 'text-green-600 bg-green-50 border-green-200';
      case 'flagged': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'failed': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const handleContinue = useCallback(() => {
    if (hasCompleted) {
      console.log('APIValidation: Execution blocked - already completed');
      return; // Prevent double execution
    }
    
    console.log('APIValidation: Starting completion');
    setHasCompleted(true);
    
    // Add delay to prevent rapid successive calls
    setTimeout(() => {
      onComplete(validationResults);
    }, 100);
  }, [validationResults, onComplete, hasCompleted]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">API Validation</h2>
        <p className="text-gray-600">
          Validating extracted data against external government and compliance APIs
        </p>
      </div>

      {/* Loading Screen */}
      {isValidating && (
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <div className="text-center mb-6">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">🔄 Validating against external data sources</h3>
            <p className="text-gray-600">Please wait while we fetch records from government and compliance APIs...</p>
          </div>

          <div className="space-y-3">
            {apiSources.map((api, index) => (
              <div key={index} className={`flex items-center p-3 rounded-lg ${
                index <= currentAPI ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
              }`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                  index < currentAPI ? 'bg-green-500' :
                  index === currentAPI ? 'bg-blue-500' : 'bg-gray-300'
                }`}>
                  {index < currentAPI ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : index === currentAPI ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  ) : (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
                <div className="flex items-center">
                  {api.icon}
                  <span className="ml-2 font-medium text-gray-900">{api.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Validation Results */}
      {!isValidating && (
        <>
          {/* Results Summary */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Validation Summary</h3>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">3</div>
                <div className="text-sm text-gray-600">Verified</div>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-lg">
                <div className="text-2xl font-bold text-amber-600">1</div>
                <div className="text-sm text-gray-600">Flagged</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">0</div>
                <div className="text-sm text-gray-600">Failed</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">5</div>
                <div className="text-sm text-gray-600">APIs Called</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">1.3s</div>
                <div className="text-sm text-gray-600">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Detailed API Results */}
          <div className="space-y-4">
            {/* Ministry of Economy */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Building className="w-6 h-6 text-blue-600 mr-3" />
                  <h4 className="text-lg font-semibold text-gray-900">Ministry of Economy (MoE)</h4>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(validationResults.moe?.status)}`}>
                  {getStatusIcon(validationResults.moe?.status)}
                  <span className="ml-1">Verified</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Company Name</div>
                  <div className="font-medium">{validationResults.moe?.data.companyName}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">License Status</div>
                  <div className="font-medium text-green-600">{validationResults.moe?.data.licenseStatus}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">License Expiry</div>
                  <div className="font-medium">{validationResults.moe?.data.licenseExpiry}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Response Time</div>
                  <div className="font-medium">{validationResults.moe?.responseTime}</div>
                </div>
              </div>
            </div>

            {/* Al Etihad Credit Bureau - Flagged */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
                  <h4 className="text-lg font-semibold text-gray-900">Al Etihad Credit Bureau – Financial Risk Insights</h4>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(validationResults.aecb?.status)}`}>
                  {getStatusIcon(validationResults.aecb?.status)}
                  <span className="ml-1">Medium Risk</span>
                </div>
              </div>
              
              {/* Credit Risk Summary Table */}
              <div className="mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Credit Score</div>
                    <div className="font-medium">{validationResults.aecb?.data.creditScore}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Credit Grade</div>
                    <div className="font-medium">{validationResults.aecb?.data.creditGrade}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Returned Cheques (12 mo)</div>
                    <div className="font-medium text-amber-600">{validationResults.aecb?.data.returnedCheques}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Credit Facilities Count</div>
                    <div className="font-medium">{validationResults.aecb?.data.creditFacilities}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Outstanding Balance</div>
                    <div className="font-medium">{validationResults.aecb?.data.outstandingBalance}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Payment Behavior</div>
                    <div className="font-medium">{validationResults.aecb?.data.paymentBehavior}</div>
                  </div>
                </div>
              </div>

              {/* Callout Banner */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                  <span className="font-medium text-amber-800">Returned cheques and low credit score flagged for manual review.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors">
                  Flag for Analyst Review
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  View Full Credit Report
                </button>
              </div>
            </div>

            {/* AML Screening */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Shield className="w-6 h-6 text-blue-600 mr-3" />
                  <h4 className="text-lg font-semibold text-gray-900">AML Screening Database</h4>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(validationResults.aml?.status)}`}>
                  {getStatusIcon(validationResults.aml?.status)}
                  <span className="ml-1">Clear</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Risk Level</div>
                  <div className="font-medium text-green-600">{validationResults.aml?.data.riskLevel}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">PEP Status</div>
                  <div className="font-medium">{validationResults.aml?.data.pep ? 'Yes' : 'No'}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Sanctions Match</div>
                  <div className="font-medium">{validationResults.aml?.data.sanctionsMatch ? 'Yes' : 'No'}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Adverse Media</div>
                  <div className="font-medium">{validationResults.aml?.data.adverseMedia ? 'Yes' : 'No'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-end">
            <button
              onClick={handleContinue}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to Risk Assessment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default APIValidation;

