import React, { useState } from 'react';
import { Eye, FileText, CheckCircle, ArrowRight, Info } from 'lucide-react';

const PreviewMode = ({ onStepSelect, onExitPreview }) => {
  const [selectedStep, setSelectedStep] = useState(null);

  const workflowSteps = [
    {
      id: 1,
      title: 'Document Upload',
      description: 'Upload required KYB documents',
      icon: FileText,
      details: 'Upload trade license, bank statements, MOA, and Emirates ID for automated processing.',
      requirements: ['Trade License', 'Bank Statement (3 months)', 'Memorandum of Association', 'Emirates ID'],
      tooltip: 'These documents are required to extract company information and verify business legitimacy.'
    },
    {
      id: 2,
      title: 'Data Extraction',
      description: 'AI-powered OCR and data extraction',
      icon: Eye,
      details: 'Advanced OCR technology extracts key information from uploaded documents with 99.5% accuracy.',
      requirements: ['OCR Processing', 'Field Validation', 'Confidence Scoring'],
      tooltip: 'AI extracts company name, license number, ownership details, and financial information automatically.'
    },
    {
      id: 3,
      title: 'Discrepancy Detection',
      description: 'Cross-reference validation across documents',
      icon: CheckCircle,
      details: 'Compare extracted data across all documents to identify inconsistencies and potential issues.',
      requirements: ['Field Comparison', 'Confidence Analysis', 'Mismatch Flagging'],
      tooltip: 'Ensures data consistency across all documents and flags any discrepancies for review.'
    },
    {
      id: 4,
      title: 'API Validation',
      description: 'External database verification',
      icon: CheckCircle,
      details: 'Validate information against government and regulatory databases for accuracy.',
      requirements: ['MoE Verification', 'DED Validation', 'AECB Credit Check', 'AML Screening'],
      tooltip: 'Real-time validation against official UAE government databases and credit bureaus.'
    },
    {
      id: 5,
      title: 'Risk Assessment',
      description: 'Hybrid AI risk scoring',
      icon: CheckCircle,
      details: 'Comprehensive risk analysis using CAMELS framework and machine learning algorithms.',
      requirements: ['CAMELS Analysis', 'LLM Scoring', 'Rule-based Engine', 'Decision Thresholds'],
      tooltip: 'Advanced risk scoring combines AI analysis with regulatory compliance frameworks.'
    },
    {
      id: 6,
      title: 'Ongoing Monitoring',
      description: 'Continuous compliance monitoring',
      icon: CheckCircle,
      details: 'Automated sanctions screening, PEP checks, and adverse media monitoring.',
      requirements: ['Sanctions Screening', 'PEP Checks', 'Adverse Media', 'Re-scoring'],
      tooltip: 'Continuous monitoring ensures ongoing compliance and early risk detection.'
    }
  ];

  const handleStepClick = (step) => {
    setSelectedStep(step);
  };

  const handleViewStep = (stepId) => {
    onStepSelect(stepId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Workflow Preview Mode</h2>
            <p className="text-slate-600">
              Explore each step of the KYB process without uploading actual documents
            </p>
          </div>
          <button
            onClick={onExitPreview}
            className="enterprise-button-secondary"
          >
            Exit Preview
          </button>
        </div>
      </div>

      {/* Workflow Steps Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {workflowSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              className={`enterprise-card p-6 cursor-pointer transition-all duration-200 hover:scale-105 ${
                selectedStep?.id === step.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
              }`}
              onClick={() => handleStepClick(step)}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Step {step.id}: {step.title}
                    </h3>
                    <div className="group relative">
                      <Info className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-help" />
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                        {step.tooltip}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-4">{step.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-slate-700">Key Components:</div>
                    <div className="flex flex-wrap gap-2">
                      {step.requirements.map((req, reqIndex) => (
                        <span
                          key={reqIndex}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewStep(step.id);
                  }}
                  className="enterprise-button-primary text-sm w-full"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview This Step
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Step Details */}
      {selectedStep && (
        <div className="enterprise-card p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-4">
            {selectedStep.title} - Detailed Overview
          </h3>
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed">{selectedStep.details}</p>
          </div>
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-slate-600">
              Click "Preview This Step" to see this step in action with sample data
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setSelectedStep(null)}
                className="enterprise-button-secondary text-sm"
              >
                Close Details
              </button>
              <button
                onClick={() => handleViewStep(selectedStep.id)}
                className="enterprise-button-primary text-sm"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Preview Step
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Information Panel */}
      <div className="enterprise-card p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-start space-x-4">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">About Preview Mode</h4>
            <p className="text-blue-800 text-sm leading-relaxed">
              Preview mode allows you to explore each step of the KYB workflow using sample data. 
              This helps you understand the process flow, see the user interface, and experience 
              the functionality without needing to upload actual documents. Each step demonstrates 
              real-world scenarios and typical outcomes you would encounter during actual KYB processing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewMode;

