/*
InSight DXP - Corporate Due Diligence Platform
Enhanced version with hybrid risk assessment model
*/

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight, Upload, CheckCircle, BarChart3, Scale, FileText, AlertCircle, TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import './App.css';

// Import components
import HybridRiskAssessment from './components/HybridRiskAssessment';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import APIBrokerMarketplace from './components/APIBrokerMarketplace';
import AssetIntelligence from './components/AssetIntelligence';

function App() {
  // Centralized state management
  const [currentView, setCurrentView] = useState('landing');
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [extractedData, setExtractedData] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [riskAssessment, setRiskAssessment] = useState(null);
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Flow steps configuration
  const flowSteps = [
    { id: 1, title: 'Upload', subtitle: 'Document Upload', icon: '📄', status: 'completed' },
    { id: 2, title: 'Extract', subtitle: 'Data Extraction', icon: '🔍', status: 'completed' },
    { id: 3, title: 'Validate', subtitle: 'External Validation', icon: '✅', status: 'completed' },
    { id: 4, title: 'Score', subtitle: 'Risk Scoring', icon: '📊', status: 'in-progress' },
    { id: 5, title: 'Review', subtitle: 'Human Review', icon: '👤', status: 'pending' },
    { id: 6, title: 'Decision', subtitle: 'Final Decision', icon: '⚖️', status: 'pending' }
  ];

  // Update flow step status based on current step
  const getFlowSteps = () => {
    return flowSteps.map(step => ({
      ...step,
      status: step.id < currentStep ? 'completed' : 
              step.id === currentStep ? 'in-progress' : 'pending'
    }));
  };

  // Initialize data from localStorage on mount
  useEffect(() => {
    try {
      const savedView = localStorage.getItem('currentView');
      const savedStep = localStorage.getItem('currentStep');
      
      if (savedView && ['landing', 'demo', 'analytics', 'assets', 'marketplace'].includes(savedView)) {
        setCurrentView(savedView);
      }
      
      if (savedStep && !isNaN(parseInt(savedStep))) {
        setCurrentStep(parseInt(savedStep));
      }
    } catch (error) {
      console.error('Error loading saved state:', error);
      setCurrentView('landing');
      setCurrentStep(1);
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('currentView', currentView);
      localStorage.setItem('currentStep', currentStep.toString());
    } catch (error) {
      console.error('Error saving state:', error);
    }
  }, [currentView, currentStep]);

  // Show toast notification
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Handle view changes
  const handleViewChange = useCallback((view) => {
    setError(null);
    setCurrentView(view);
    
    if (view === 'demo') {
      setCurrentStep(4); // Start at risk scoring step
    }
  }, []);

  // Handle step navigation
  const handleStepChange = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  // Mock extracted data for demo
  const mockExtractedData = {
    companyName: "Al Noor Trading LLC",
    tradeNumber: "CN-1234567",
    licenseNumber: "A-8271",
    establishmentDate: "2019-03-15",
    businessActivity: "General Trading",
    authorizedCapital: "AED 500,000",
    paidUpCapital: "AED 300,000",
    owners: [
      { name: "Ahmed Al Mansouri", nationality: "UAE", sharePercentage: 51 },
      { name: "Sameer Khan", nationality: "Pakistan", sharePercentage: 49 }
    ],
    address: "Office 204, Business Bay, Dubai, UAE",
    poBox: "26233"
  };

  // Mock validation results
  const mockValidationResults = {
    amlCheck: { status: 'clear', confidence: 95 },
    sanctionsCheck: { status: 'clear', confidence: 98 },
    governmentRegistry: { status: 'verified', confidence: 100 },
    creditCheck: { status: 'good', score: 720, confidence: 85 }
  };

  // Navigation component
  const Navigation = () => (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => handleViewChange('demo')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === 'demo' 
            ? 'bg-green-600 text-white' 
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
        }`}
      >
        Demo
      </button>
      <button
        onClick={() => handleViewChange('analytics')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === 'analytics' 
            ? 'bg-orange-600 text-white' 
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
        }`}
      >
        Operations Intelligence
      </button>
      <button
        onClick={() => handleViewChange('assets')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === 'assets' 
            ? 'bg-teal-600 text-white' 
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
        }`}
      >
        Asset Intelligence
      </button>
      <button
        onClick={() => handleViewChange('marketplace')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === 'marketplace' 
            ? 'bg-purple-600 text-white' 
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
        }`}
      >
        API Marketplace
      </button>
      <button
        onClick={() => handleViewChange('landing')}
        className="px-4 py-2 rounded-lg font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
      >
        Reset
      </button>
    </div>
  );

  // Progress indicator component
  const ProgressIndicator = () => (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Workflow Progress</h3>
        <span className="text-sm text-gray-500">Step {currentStep} of {flowSteps.length}</span>
      </div>
      <div className="flex items-center space-x-4">
        {getFlowSteps().map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
              step.status === 'completed' ? 'bg-green-100 text-green-800' :
              step.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
              'bg-gray-100 text-gray-500'
            }`}>
              {step.id}
            </div>
            <div className="ml-2 text-sm">
              <div className="font-medium text-gray-900">{step.title}</div>
              <div className="text-gray-500">{step.subtitle}</div>
            </div>
            {index < flowSteps.length - 1 && (
              <ChevronRight className="w-4 h-4 text-gray-400 mx-4" />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // Landing page component
  const LandingPage = () => (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">InSight DXP</h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-powered SME KYB onboarding with automated document processing, intelligent risk assessment, and comprehensive compliance validation
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Smart Document Processing</h3>
            <p className="text-gray-600">
              Advanced OCR and AI extraction from trade licenses, bank statements, and corporate documents with 99.5% accuracy
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Hybrid Risk Assessment</h3>
            <p className="text-gray-600">
              ML-powered risk scoring with CAMELS framework, AML screening, and real-time regulatory compliance checks
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <Scale className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Compliance Automation</h3>
            <p className="text-gray-600">
              Automated validation against UAE regulatory requirements, sanctions screening, and audit trail generation
            </p>
          </div>
        </div>
        
        <button
          onClick={() => handleViewChange('demo')}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Start Due Diligence
        </button>
      </div>
    </div>
  );

  // Demo layout component
  const DemoLayout = ({ children }) => (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Left sidebar */}
        <div className="w-64 bg-blue-600 text-white p-6">
          <h2 className="text-xl font-bold mb-6">InSight DXP</h2>
          <div className="space-y-4">
            {getFlowSteps().map((step) => (
              <div
                key={step.id}
                className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                  step.status === 'completed' ? 'bg-green-500 bg-opacity-20' :
                  step.status === 'in-progress' ? 'bg-white bg-opacity-20' :
                  'bg-gray-500 bg-opacity-20'
                }`}
                onClick={() => step.id <= currentStep && handleStepChange(step.id)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
                  step.status === 'completed' ? 'bg-green-500' :
                  step.status === 'in-progress' ? 'bg-white text-blue-600' :
                  'bg-gray-400'
                }`}>
                  {step.status === 'completed' ? <CheckCircle className="w-4 h-4" /> : step.id}
                </div>
                <div>
                  <div className="font-medium">{step.title}</div>
                  <div className="text-sm opacity-75">{step.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-6">
          <Navigation />
          {children}
        </div>
      </div>
    </div>
  );

  // Render content based on current view
  const renderContent = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
        
      case 'demo':
        return (
          <DemoLayout>
            {currentStep === 1 && (
              <DocumentUpload
                onComplete={(uploadData) => {
                  setUploadedData(uploadData);
                  setCurrentStep(2);
                }}
              />
            )}
            {currentStep === 2 && (
              <DataExtraction
                uploadedData={uploadedData}
                onComplete={(extractedData) => {
                  setExtractedData(extractedData);
                  setCurrentStep(3);
                }}
              />
            )}
            {currentStep === 3 && (
              <DiscrepancyDetection
                extractedData={extractedData}
                onComplete={(discrepancyResults) => {
                  setDiscrepancyResults(discrepancyResults);
                  setCurrentStep(4);
                }}
              />
            )}
            {currentStep === 4 && (
              <APIValidation
                extractedData={extractedData}
                discrepancyResults={discrepancyResults}
                onComplete={(validationResults) => {
                  setValidationResults(validationResults);
                  setCurrentStep(5);
                }}
              />
            )}
            {currentStep === 5 && (
              <AutomatedRiskAssessment
                extractedData={extractedData}
                validationResults={validationResults}
                onComplete={(assessment) => {
                  setRiskAssessment(assessment);
                  setCurrentStep(6);
                }}
              />
            )}
            {currentStep === 6 && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-2xl font-bold mb-4">Workflow Complete</h2>
                <p className="text-gray-600 mb-4">
                  The automated KYB workflow has been completed successfully.
                </p>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start New Assessment
                </button>
              </div>
            )}
          </DemoLayout>
        );
        
      case 'analytics':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="p-4">
              <Navigation />
            </div>
            <AnalyticsDashboard />
          </div>
        );
        
      case 'assets':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="p-4">
              <Navigation />
            </div>
            <AssetIntelligence />
          </div>
        );
        
      case 'marketplace':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="p-4">
              <Navigation />
            </div>
            <APIBrokerMarketplace />
          </div>
        );
        
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="App">
      {renderContent()}
      
      {/* Toast notifications */}
      {toast && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          toast.type === 'success' ? 'bg-green-600 text-white' :
          toast.type === 'error' ? 'bg-red-600 text-white' :
          'bg-blue-600 text-white'
        }`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;

