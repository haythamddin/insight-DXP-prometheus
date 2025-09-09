import React, { useState, useEffect, useCallback } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import './App.css';

// Import all components
import DocumentUpload from './components/DocumentUpload';
import DataExtraction from './components/DataExtraction';
import EnhancedDiscrepancyDetection from './components/EnhancedDiscrepancyDetection';
import APIValidation from './components/APIValidation';
import FixedHybridRiskAssessment from './components/FixedHybridRiskAssessment';
import OngoingMonitoring from './components/OngoingMonitoring';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AssetIntelligence from './components/AssetIntelligence';
import APIBrokerMarketplace from './components/APIBrokerMarketplace';
import CorporateRelationshipExplorer from './components/CorporateRelationshipExplorer';
import PreviewMode from './components/PreviewMode';

function App() {
  // State management
  const [currentView, setCurrentView] = useState('landing');
  const [currentStep, setCurrentStep] = useState(1);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false); // Execution guard

  // Data states
  const [uploadedData, setUploadedData] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [discrepancyResults, setDiscrepancyResults] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [riskAssessment, setRiskAssessment] = useState(null);
  const [monitoringResults, setMonitoringResults] = useState(null);

  // Initialize from localStorage
  useEffect(() => {
    const savedView = localStorage.getItem('currentView');
    const savedStep = parseInt(localStorage.getItem('currentStep')) || 1;
    const savedPreview = localStorage.getItem('isPreviewMode') === 'true';
    
    // Default to 'landing' if no saved view or if saved view is invalid
    const initialView = savedView && ['landing', 'demo', 'analytics', 'assets', 'marketplace', 'relationships'].includes(savedView) ? savedView : 'landing';
    
    setCurrentView(initialView);
    setCurrentStep(savedStep);
    setIsPreviewMode(savedPreview);

    // Load saved data
    const savedUploadedData = localStorage.getItem('uploadedData');
    const savedExtractedData = localStorage.getItem('extractedData');
    const savedDiscrepancyResults = localStorage.getItem('discrepancyResults');
    const savedValidationResults = localStorage.getItem('validationResults');
    const savedRiskAssessment = localStorage.getItem('riskAssessment');
    const savedMonitoringResults = localStorage.getItem('monitoringResults');

    if (savedUploadedData) setUploadedData(JSON.parse(savedUploadedData));
    if (savedExtractedData) setExtractedData(JSON.parse(savedExtractedData));
    if (savedDiscrepancyResults) setDiscrepancyResults(JSON.parse(savedDiscrepancyResults));
    if (savedValidationResults) setValidationResults(JSON.parse(savedValidationResults));
    if (savedRiskAssessment) setRiskAssessment(JSON.parse(savedRiskAssessment));
    if (savedMonitoringResults) setMonitoringResults(JSON.parse(savedMonitoringResults));
  }, []);

  // Sync state to localStorage (optimized to prevent double updates)
  useEffect(() => {
    const currentStoredView = localStorage.getItem('currentView');
    const currentStoredStep = localStorage.getItem('currentStep');
    const currentStoredPreview = localStorage.getItem('isPreviewMode');
    
    if (currentStoredView !== currentView) {
      localStorage.setItem('currentView', currentView);
    }
    if (currentStoredStep !== currentStep.toString()) {
      localStorage.setItem('currentStep', currentStep.toString());
    }
    if (currentStoredPreview !== isPreviewMode.toString()) {
      localStorage.setItem('isPreviewMode', isPreviewMode.toString());
    }
  }, [currentView, currentStep, isPreviewMode]);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Auto-dismiss error
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 10000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Step completion handlers with execution guards
  const handleStepCompletion = useCallback((stepNumber, data, dataKey, successMessage) => {
    if (isExecuting) {
      console.log('Execution blocked - already in progress');
      return; // Prevent double execution
    }
    
    // Check if we're already at this step or beyond to prevent unnecessary updates
    if (currentStep >= stepNumber) {
      console.log(`Step ${stepNumber} already completed, skipping`);
      return;
    }
    
    console.log(`Starting step completion: ${stepNumber}, ${dataKey}`);
    setIsExecuting(true);
    
    // Use requestAnimationFrame to batch updates and prevent race conditions
    requestAnimationFrame(() => {
      if (!isPreviewMode) {
        // Update data state
        switch (dataKey) {
          case 'uploadedData':
            setUploadedData(data);
            break;
          case 'extractedData':
            setExtractedData(data);
            break;
          case 'discrepancyResults':
            setDiscrepancyResults(data);
            break;
          case 'validationResults':
            setValidationResults(data);
            break;
          case 'riskAssessment':
            setRiskAssessment(data);
            break;
          case 'monitoringResults':
            setMonitoringResults(data);
            break;
        }
        
        // Update localStorage
        try {
          localStorage.setItem(dataKey, JSON.stringify(data));
          localStorage.setItem('currentStep', stepNumber.toString());
        } catch (error) {
          console.warn('Failed to save to localStorage:', error);
        }
      }
      
      // Update current step
      setCurrentStep(stepNumber);
      
      // Show success message
      setToast({ type: 'success', message: successMessage });
      
      console.log(`Step completion finished: ${stepNumber}`);
      
      // Reset execution guard with delay to prevent rapid successive calls
      setTimeout(() => {
        setIsExecuting(false);
        console.log('Execution guard reset');
      }, 1000); // Increased delay
    });
  }, [isPreviewMode, isExecuting, currentStep]);

  const handleViewChange = useCallback((view) => {
    setCurrentView(view);
    if (view === 'demo') {
      setCurrentStep(1);
      setIsPreviewMode(false);
    }
  }, []);

  const handleStepChange = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  const handlePreviewStep = useCallback((step) => {
    setCurrentView('demo');
    setCurrentStep(step);
    setIsPreviewMode(true);
  }, []);

  const handleExitPreview = useCallback(() => {
    setIsPreviewMode(false);
    setCurrentView('landing');
    setCurrentStep(1);
  }, []);

  // Step status helper
  const getStepStatuses = () => {
    return [
      { 
        id: 1, 
        title: 'Upload', 
        subtitle: 'Documents',
        status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'in-progress' : 'pending' 
      },
      { 
        id: 2, 
        title: 'Extract', 
        subtitle: 'Data',
        status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'in-progress' : 'pending' 
      },
      { 
        id: 3, 
        title: 'Detect', 
        subtitle: 'Discrepancies',
        status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'in-progress' : 'pending' 
      },
      { 
        id: 4, 
        title: 'Validate', 
        subtitle: 'APIs',
        status: currentStep > 4 ? 'completed' : currentStep === 4 ? 'in-progress' : 'pending' 
      },
      { 
        id: 5, 
        title: 'Assess', 
        subtitle: 'Risk',
        status: currentStep > 5 ? 'completed' : currentStep === 5 ? 'in-progress' : 'pending' 
      },
      { 
        id: 6, 
        title: 'Monitor', 
        subtitle: 'Ongoing',
        status: currentStep > 6 ? 'completed' : currentStep === 6 ? 'in-progress' : 'pending' 
      }
    ];
  };

  // Landing Page Component
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-20">
      <div className="container-enterprise py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
              🚀 Enterprise KYB Platform
            </span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            InSight <span className="text-blue-600">DXP</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            AI-powered SME KYB onboarding with automated document processing, intelligent risk 
            assessment, and comprehensive compliance validation
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="enterprise-card p-8 text-center group hover:scale-105 transition-transform duration-200">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:shadow-lg transition-shadow">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">Smart Document Processing</h3>
            <p className="text-slate-600 leading-relaxed">
              Advanced OCR and AI extraction from trade licenses, bank statements, and 
              corporate documents with 99.5% accuracy and real-time validation
            </p>
          </div>

          <div className="enterprise-card p-8 text-center group hover:scale-105 transition-transform duration-200">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:shadow-lg transition-shadow">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">Intelligent Risk Assessment</h3>
            <p className="text-slate-600 leading-relaxed">
              ML-powered risk scoring with CAMELS framework, AML screening, and real-time 
              regulatory compliance checks with hybrid decision engine
            </p>
          </div>

          <div className="enterprise-card p-8 text-center group hover:scale-105 transition-transform duration-200">
            <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:shadow-lg transition-shadow">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">Compliance Automation</h3>
            <p className="text-slate-600 leading-relaxed">
              Automated validation against UAE regulatory requirements, sanctions screening, and audit 
              trail generation with comprehensive reporting
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-20">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">99.5%</div>
              <div className="text-slate-600 font-medium">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">4.2hrs</div>
              <div className="text-slate-600 font-medium">Avg Processing</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-violet-600 mb-2">24/7</div>
              <div className="text-slate-600 font-medium">API Availability</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">78.3%</div>
              <div className="text-slate-600 font-medium">Approval Rate</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-4">
          <button
            onClick={() => handleViewChange('demo')}
            className="enterprise-button-primary text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 mr-4"
          >
            Start Due Diligence Process
          </button>
          <button
            onClick={() => {
              setCurrentView('demo');
              setIsPreviewMode(true);
            }}
            className="enterprise-button-secondary text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Preview Workflow
          </button>
          <p className="text-slate-500 mt-4">
            Experience the complete KYB workflow or preview it without uploading files
          </p>
        </div>
      </div>
    </div>
  );

  // Demo Layout Component
  const DemoLayout = ({ children }) => (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="container-enterprise py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">I</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">InSight DXP</h1>
                <p className="text-slate-600 text-sm">AI-powered SME KYB onboarding platform</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-500 mb-1">Step {currentStep} of 6</div>
              <div className="flex items-center space-x-3">
                <div className="text-2xl font-bold text-blue-600">{Math.round((currentStep / 6) * 100)}%</div>
                <div className="text-sm text-slate-600">Complete</div>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Main Content */}
      <div className="container-enterprise py-8">
        <div className="flex gap-8">
          {/* Enhanced Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="enterprise-card p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                Process Overview
              </h3>
              <div className="space-y-4">
                {getStepStatuses().map((step) => (
                  <div key={step.id} className={`flex items-center p-4 rounded-xl transition-all duration-200 ${
                    step.status === 'completed' ? 'bg-emerald-50 border-2 border-emerald-200' :
                    step.status === 'in-progress' ? 'bg-blue-50 border-2 border-blue-200' :
                    'bg-slate-50 border-2 border-slate-200'
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-semibold text-sm transition-all duration-200 ${
                      step.status === 'completed' ? 'bg-emerald-500 text-white' :
                      step.status === 'in-progress' ? 'bg-blue-500 text-white' :
                      'bg-slate-300 text-slate-600'
                    }`}>
                      {step.status === 'completed' ? '✓' : step.id}
                    </div>
                    <div className="flex-1">
                      <div className={`font-semibold text-sm transition-colors duration-200 ${
                        step.status === 'completed' ? 'text-emerald-800' :
                        step.status === 'in-progress' ? 'text-blue-800' :
                        'text-slate-600'
                      }`}>
                        {step.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{step.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Process Insights */}
              <div className="mt-8 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">Process Insights</h4>
                <div className="space-y-2 text-xs text-blue-700">
                  <div className="flex justify-between">
                    <span>Avg. Completion Time:</span>
                    <span className="font-medium">4.2 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="font-medium">98.7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>API Response Time:</span>
                    <span className="font-medium">1.2s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="fade-in">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render logic
  const renderContent = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      
      case 'demo':
        if (isPreviewMode && currentStep === 1) {
          return (
            <DemoLayout>
              <PreviewMode 
                onStepSelect={handlePreviewStep}
                onExitPreview={handleExitPreview}
              />
            </DemoLayout>
          );
        }
        
        return (
          <DemoLayout>
            {currentStep === 1 && (
              <DocumentUpload
                isPreviewMode={isPreviewMode}
                onComplete={(data) => handleStepCompletion(2, data, 'uploadedData', 'Documents uploaded successfully!')}
              />
            )}
            {currentStep === 2 && (
              <DataExtraction
                uploadedData={uploadedData}
                isPreviewMode={isPreviewMode}
                onComplete={(data) => handleStepCompletion(3, data, 'extractedData', 'Data extraction completed!')}
              />
            )}
            {currentStep === 3 && (
              <EnhancedDiscrepancyDetection
                extractedData={extractedData}
                isPreviewMode={isPreviewMode}
                onComplete={(data) => handleStepCompletion(4, data, 'discrepancyResults', 'Discrepancy detection completed!')}
              />
            )}
            {currentStep === 4 && (
              <APIValidation
                extractedData={extractedData}
                discrepancyResults={discrepancyResults}
                isPreviewMode={isPreviewMode}
                onComplete={(data) => handleStepCompletion(5, data, 'validationResults', 'API validation completed!')}
              />
            )}
            {currentStep === 5 && (
              <FixedHybridRiskAssessment
                extractedData={extractedData}
                validationResults={validationResults}
                isPreviewMode={isPreviewMode}
                onComplete={(data) => handleStepCompletion(6, data, 'riskAssessment', 'Risk assessment completed!')}
              />
            )}
            {currentStep === 6 && (
              <OngoingMonitoring
                entityData={extractedData}
                isPreviewMode={isPreviewMode}
                onComplete={(data) => {
                  if (!isPreviewMode) {
                    setMonitoringResults(data);
                    localStorage.setItem('monitoringResults', JSON.stringify(data));
                  }
                  setToast({ type: 'success', message: 'KYB process completed successfully!' });
                }}
              />
            )}
          </DemoLayout>
        );
      
      case 'analytics':
        return <div className="pt-20"><AnalyticsDashboard /></div>;
      
      case 'assets':
        return <div className="pt-20"><AssetIntelligence /></div>;
      
      case 'marketplace':
        return <div className="pt-20"><APIBrokerMarketplace /></div>;
      
      case 'relationships':
        return <div className="pt-20"><CorporateRelationshipExplorer /></div>;
      
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="App">
      {/* Enhanced Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => handleViewChange('landing')}
              className={`nav-button ${
                currentView === 'landing' 
                  ? 'nav-button-active bg-slate-900 focus:ring-slate-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Home</span>
              </span>
            </button>
            <button
              onClick={() => handleViewChange('demo')}
              className={`nav-button ${
                currentView === 'demo' 
                  ? 'nav-button-active bg-emerald-600 focus:ring-emerald-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Demo</span>
              </span>
            </button>
            <button
              onClick={() => handleViewChange('analytics')}
              className={`nav-button ${
                currentView === 'analytics' 
                  ? 'nav-button-active bg-orange-600 focus:ring-orange-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span className="hidden sm:inline">Operations</span>
              </span>
            </button>
            <button
              onClick={() => handleViewChange('assets')}
              className={`nav-button ${
                currentView === 'assets' 
                  ? 'nav-button-active bg-teal-600 focus:ring-teal-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="hidden sm:inline">Assets</span>
              </span>
            </button>
            <button
              onClick={() => handleViewChange('marketplace')}
              className={`nav-button ${
                currentView === 'marketplace' 
                  ? 'nav-button-active bg-violet-600 focus:ring-violet-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="hidden sm:inline">APIs</span>
              </span>
            </button>
            <button
              onClick={() => handleViewChange('relationships')}
              className={`nav-button ${
                currentView === 'relationships' 
                  ? 'nav-button-active bg-indigo-600 focus:ring-indigo-500' 
                  : 'nav-button-inactive'
              }`}
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="hidden sm:inline">Relationships</span>
              </span>
            </button>
            <div className="w-px bg-slate-200 mx-1"></div>
            <button
              onClick={() => {
                localStorage.clear();
                setCurrentView('landing');
                setCurrentStep(1);
                setIsPreviewMode(false);
                setUploadedData(null);
                setExtractedData(null);
                setDiscrepancyResults(null);
                setValidationResults(null);
                setRiskAssessment(null);
                setMonitoringResults(null);
              }}
              className="nav-button bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 focus:ring-offset-2"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="hidden sm:inline">Reset</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Toast Notifications */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 slide-up">
          <div className={`enterprise-card p-4 flex items-center space-x-3 min-w-80 ${
            toast.type === 'error' ? 'border-red-200 bg-red-50' :
            toast.type === 'success' ? 'border-emerald-200 bg-emerald-50' :
            'border-blue-200 bg-blue-50'
          }`}>
            {toast.type === 'error' && <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />}
            {toast.type === 'success' && (
              <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {toast.type === 'info' && (
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <span className={`font-medium flex-1 ${
              toast.type === 'error' ? 'text-red-800' :
              toast.type === 'success' ? 'text-emerald-800' :
              'text-blue-800'
            }`}>
              {toast.message}
            </span>
            <button
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Error Display */}
      {error && (
        <div className="fixed bottom-6 right-6 z-50 slide-up">
          <div className="enterprise-card border-red-200 bg-red-50 p-6 max-w-md">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-red-800 mb-1">System Error</div>
                <div className="text-sm text-red-700 leading-relaxed">{error}</div>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-red-400 hover:text-red-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {renderContent()}
    </div>
  );
}

export default App;

