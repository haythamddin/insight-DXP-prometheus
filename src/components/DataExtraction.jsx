import React, { useState, useEffect, useCallback } from 'react';
import { FileText, CheckCircle, Eye, Brain, Zap } from 'lucide-react';

const DataExtraction = ({ uploadedData, onComplete }) => {
  const [isExtracting, setIsExtracting] = useState(true);
  const [extractedData, setExtractedData] = useState(null);
  const [currentFile, setCurrentFile] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);

  const extractionSteps = [
    { name: 'OCR Processing', status: 'completed', file: 'trade_license.pdf' },
    { name: 'AI Field Detection', status: 'completed', file: 'bank_statement.pdf' },
    { name: 'Data Validation', status: 'completed', file: 'memorandum.pdf' },
    { name: 'Entity Mapping', status: 'in-progress', file: 'emirates_id.pdf' }
  ];

  useEffect(() => {
    // Simulate extraction process
    const timer = setTimeout(() => {
      setIsExtracting(false);
      setExtractedData({
        companyName: "Al Noor Trading LLC",
        tradeNumber: "CN-1234567",
        licenseNumber: "A-8271",
        establishmentDate: "2019-03-15",
        businessActivity: "General Trading",
        authorizedCapital: "AED 500,000",
        paidUpCapital: "AED 300,000",
        owners: [
          { name: "Ahmed Al Mansouri", nationality: "UAE", sharePercentage: 51, emiratesId: "784-1985-1234567-8" },
          { name: "Sameer Khan", nationality: "Pakistan", sharePercentage: 49, emiratesId: "784-1987-2345678-9" }
        ],
        address: "Office 204, Business Bay, Dubai, UAE",
        poBox: "26233",
        bankAccount: "AE070331234567890123456",
        bankName: "Emirates NBD",
        extractionConfidence: 98.5
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleContinue = useCallback(() => {
    if (hasCompleted) {
      console.log('DataExtraction: Execution blocked - already completed');
      return; // Prevent double execution
    }
    
    console.log('DataExtraction: Starting completion');
    setHasCompleted(true);
    
    // Add small delay to prevent rapid successive calls
    setTimeout(() => {
      onComplete(extractedData);
    }, 100);
  }, [extractedData, onComplete, hasCompleted]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Data Extraction</h2>
        <p className="text-gray-600">
          AI-powered extraction of key business information from uploaded documents
        </p>
      </div>

      {/* Extraction Progress */}
      {isExtracting ? (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center mb-6">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Extracting Data</h3>
            <p className="text-gray-600">Processing documents with advanced OCR and AI field detection...</p>
          </div>

          <div className="space-y-3">
            {extractionSteps.map((step, index) => (
              <div key={index} className="flex items-center p-3 rounded-lg bg-gray-50">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                  step.status === 'completed' ? 'bg-green-500' :
                  step.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : step.status === 'in-progress' ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  ) : (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{step.name}</div>
                  <div className="text-sm text-gray-600">{step.file}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Extraction Results */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Extracted Information</h3>
              <div className="flex items-center text-green-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-medium">{extractedData?.extractionConfidence}% Confidence</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Company Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 mb-3">Company Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Company Name:</span>
                    <span className="font-medium">{extractedData?.companyName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Trade Number:</span>
                    <span className="font-medium">{extractedData?.tradeNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">License Number:</span>
                    <span className="font-medium">{extractedData?.licenseNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Establishment Date:</span>
                    <span className="font-medium">{extractedData?.establishmentDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Business Activity:</span>
                    <span className="font-medium">{extractedData?.businessActivity}</span>
                  </div>
                </div>
              </div>

              {/* Financial Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 mb-3">Financial Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Authorized Capital:</span>
                    <span className="font-medium">{extractedData?.authorizedCapital}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Paid-up Capital:</span>
                    <span className="font-medium">{extractedData?.paidUpCapital}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank Account:</span>
                    <span className="font-medium">{extractedData?.bankAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank Name:</span>
                    <span className="font-medium">{extractedData?.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Address:</span>
                    <span className="font-medium text-right">{extractedData?.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ownership Information */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ownership Structure</h3>
            <div className="space-y-3">
              {extractedData?.owners.map((owner, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{owner.name}</div>
                    <div className="text-sm text-gray-600">Nationality: {owner.nationality}</div>
                    <div className="text-sm text-gray-600">Emirates ID: {owner.emiratesId}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">{owner.sharePercentage}%</div>
                    <div className="text-sm text-gray-600">Ownership</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-end">
                <button
                  onClick={handleContinue}
                  disabled={hasCompleted}
                  className={`enterprise-button-primary ${hasCompleted ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Continue to Discrepancy Detection
                </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DataExtraction;

