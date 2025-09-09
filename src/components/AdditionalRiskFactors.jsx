import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, TrendingUp, TrendingDown, Eye, FileText, Users, Globe, DollarSign, Shield, Clock, Flag } from 'lucide-react';

const AdditionalRiskFactors = ({ extractedData, validationResults, onUpdate }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [showDetails, setShowDetails] = useState({});

  // Financial Irregularities Analysis
  const financialIrregularities = {
    overall: { score: 25, status: 'low', label: 'Low Risk' },
    factors: [
      {
        id: 'cash_flow',
        name: 'Cash Flow Patterns',
        status: 'normal',
        score: 15,
        description: 'Regular cash flow patterns detected',
        details: 'Monthly cash flow shows consistent business operations with seasonal variations typical for trading companies.',
        recommendation: 'No action required'
      },
      {
        id: 'transaction_volume',
        name: 'Transaction Volume Analysis',
        status: 'flagged',
        score: 35,
        description: 'Unusual spike in transaction volume detected',
        details: 'Transaction volume increased by 340% in Q3 2024 compared to historical average. Requires investigation.',
        recommendation: 'Request explanation for volume increase'
      },
      {
        id: 'account_behavior',
        name: 'Account Behavior',
        status: 'normal',
        score: 20,
        description: 'Standard account usage patterns',
        details: 'Account activity aligns with declared business activities. No dormancy or unusual patterns detected.',
        recommendation: 'Continue monitoring'
      },
      {
        id: 'returned_cheques',
        name: 'Returned Cheques',
        status: 'concern',
        score: 45,
        description: '3 returned cheques in last 12 months',
        details: 'Total value: AED 45,000. All subsequently cleared within 7 days. Indicates temporary liquidity issues.',
        recommendation: 'Enhanced monitoring recommended'
      }
    ]
  };

  // Ownership Structure Analysis
  const ownershipAnalysis = {
    overall: { score: 45, status: 'medium', label: 'Moderate Complexity' },
    structure: {
      directOwners: 2,
      indirectOwners: 1,
      corporateOwners: 1,
      layers: 2,
      jurisdictions: ['UAE', 'BVI']
    },
    factors: [
      {
        id: 'ownership_layers',
        name: 'Ownership Layers',
        status: 'medium',
        score: 40,
        description: '2-layer ownership structure',
        details: 'Al Noor Trading LLC → Al Noor Holdings (BVI) → Individual Beneficial Owners',
        recommendation: 'Verify beneficial ownership documentation'
      },
      {
        id: 'beneficial_owners',
        name: 'Beneficial Ownership Transparency',
        status: 'good',
        score: 25,
        description: 'Clear beneficial ownership identified',
        details: 'All beneficial owners (>25% stake) clearly identified with supporting documentation.',
        recommendation: 'Documentation complete'
      },
      {
        id: 'corporate_structure',
        name: 'Corporate Structure Complexity',
        status: 'medium',
        score: 50,
        description: 'Moderate complexity with offshore entity',
        details: 'Includes BVI holding company. Standard structure for UAE trading companies.',
        recommendation: 'Monitor for changes'
      },
      {
        id: 'pep_exposure',
        name: 'PEP Exposure',
        status: 'clear',
        score: 10,
        description: 'No PEP connections identified',
        details: 'Comprehensive screening shows no politically exposed person connections.',
        recommendation: 'Continue periodic screening'
      }
    ]
  };

  // Jurisdiction Risk Analysis
  const jurisdictionRisk = {
    overall: { score: 25, status: 'low', label: 'Low Risk' },
    jurisdictions: [
      {
        country: 'United Arab Emirates',
        code: 'AE',
        riskScore: 20,
        status: 'low',
        factors: {
          fatfRating: 'Largely Compliant',
          corruptionIndex: 69,
          regulatoryEnvironment: 'Strong',
          sanctions: 'None'
        }
      },
      {
        country: 'British Virgin Islands',
        code: 'VG',
        riskScore: 35,
        status: 'medium',
        factors: {
          fatfRating: 'Largely Compliant',
          corruptionIndex: 'N/A',
          regulatoryEnvironment: 'Moderate',
          sanctions: 'None'
        }
      }
    ]
  };

  // Enhanced Due Diligence Triggers
  const eddTriggers = [
    {
      id: 'transaction_volume',
      triggered: true,
      severity: 'medium',
      description: 'Unusual transaction volume spike',
      threshold: 'Volume increase >200%',
      action: 'Source of funds verification required'
    },
    {
      id: 'returned_cheques',
      triggered: true,
      severity: 'medium',
      description: 'Multiple returned cheques',
      threshold: '>2 returned cheques in 12 months',
      action: 'Liquidity assessment required'
    },
    {
      id: 'offshore_structure',
      triggered: true,
      severity: 'low',
      description: 'Offshore holding company',
      threshold: 'Any offshore jurisdiction',
      action: 'Enhanced ownership verification'
    },
    {
      id: 'high_risk_jurisdiction',
      triggered: false,
      severity: 'low',
      description: 'High-risk jurisdiction exposure',
      threshold: 'FATF grey/blacklist countries',
      action: 'Not applicable'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
      case 'good':
      case 'clear':
      case 'low': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'concern':
      case 'medium':
      case 'flagged': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'high':
      case 'critical': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'normal':
      case 'good':
      case 'clear':
      case 'low': return <CheckCircle className="w-4 h-4" />;
      case 'concern':
      case 'medium':
      case 'flagged': return <AlertTriangle className="w-4 h-4" />;
      case 'high':
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const toggleDetails = (section) => {
    setShowDetails(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (isAnalyzing) {
    return (
      <div className="enterprise-card p-8">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Analyzing Additional Risk Factors</h3>
          <p className="text-slate-600 mb-6">
            Performing deep analysis of financial patterns, ownership structures, and jurisdictional risks...
          </p>
          <div className="space-y-2 text-sm text-slate-500">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span>Analyzing financial irregularities</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <span>Mapping ownership structures</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <span>Assessing jurisdiction risks</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
              <span>Evaluating EDD triggers</span>
            </div>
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
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Additional Risk Factor Analysis</h2>
            <p className="text-slate-600">
              Comprehensive assessment of financial patterns, ownership complexity, and jurisdictional risks
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-amber-600">Medium</div>
            <div className="text-sm text-slate-600">Overall Risk Level</div>
          </div>
        </div>
      </div>

      {/* Risk Factor Summary Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Financial Irregularities */}
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-6 h-6 text-slate-600" />
              <h3 className="text-lg font-semibold text-slate-900">Financial Analysis</h3>
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
              getStatusColor(financialIrregularities.overall.status)
            }`}>
              {getStatusIcon(financialIrregularities.overall.status)}
              <span className="ml-2">{financialIrregularities.overall.label}</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-2">{financialIrregularities.overall.score}/100</div>
          <div className="text-sm text-slate-600 mb-4">
            {financialIrregularities.factors.filter(f => f.status === 'flagged' || f.status === 'concern').length} issues identified
          </div>
          <button
            onClick={() => toggleDetails('financial')}
            className="enterprise-button-secondary text-sm w-full"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </button>
        </div>

        {/* Ownership Structure */}
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Users className="w-6 h-6 text-slate-600" />
              <h3 className="text-lg font-semibold text-slate-900">Ownership Structure</h3>
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
              getStatusColor(ownershipAnalysis.overall.status)
            }`}>
              {getStatusIcon(ownershipAnalysis.overall.status)}
              <span className="ml-2">{ownershipAnalysis.overall.label}</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-2">{ownershipAnalysis.overall.score}/100</div>
          <div className="text-sm text-slate-600 mb-4">
            {ownershipAnalysis.structure.layers} layers, {ownershipAnalysis.structure.jurisdictions.length} jurisdictions
          </div>
          <button
            onClick={() => toggleDetails('ownership')}
            className="enterprise-button-secondary text-sm w-full"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Structure
          </button>
        </div>

        {/* Jurisdiction Risk */}
        <div className="enterprise-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Globe className="w-6 h-6 text-slate-600" />
              <h3 className="text-lg font-semibold text-slate-900">Jurisdiction Risk</h3>
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
              getStatusColor(jurisdictionRisk.overall.status)
            }`}>
              {getStatusIcon(jurisdictionRisk.overall.status)}
              <span className="ml-2">{jurisdictionRisk.overall.label}</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-2">{jurisdictionRisk.overall.score}/100</div>
          <div className="text-sm text-slate-600 mb-4">
            {jurisdictionRisk.jurisdictions.length} jurisdictions assessed
          </div>
          <button
            onClick={() => toggleDetails('jurisdiction')}
            className="enterprise-button-secondary text-sm w-full"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Assessment
          </button>
        </div>
      </div>

      {/* Financial Irregularities Details */}
      {showDetails.financial && (
        <div className="enterprise-card">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Financial Irregularities Analysis</h3>
          </div>
          <div className="p-6 space-y-4">
            {financialIrregularities.factors.map((factor) => (
              <div key={factor.id} className={`p-4 rounded-lg border ${getStatusColor(factor.status)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getStatusIcon(factor.status)}
                      <span className="font-semibold">{factor.name}</span>
                      <span className="text-sm font-medium">Score: {factor.score}</span>
                    </div>
                    <p className="text-sm mb-2">{factor.description}</p>
                    <p className="text-xs text-slate-600 mb-2">{factor.details}</p>
                    <p className="text-xs font-medium">
                      <strong>Recommendation:</strong> {factor.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ownership Structure Details */}
      {showDetails.ownership && (
        <div className="enterprise-card">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Ownership Structure Analysis</h3>
          </div>
          <div className="p-6">
            {/* Structure Overview */}
            <div className="mb-6 p-4 bg-slate-50 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-3">Structure Overview</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div><strong>Direct Owners:</strong> {ownershipAnalysis.structure.directOwners}</div>
                <div><strong>Indirect Owners:</strong> {ownershipAnalysis.structure.indirectOwners}</div>
                <div><strong>Corporate Owners:</strong> {ownershipAnalysis.structure.corporateOwners}</div>
                <div><strong>Ownership Layers:</strong> {ownershipAnalysis.structure.layers}</div>
                <div><strong>Jurisdictions:</strong> {ownershipAnalysis.structure.jurisdictions.join(', ')}</div>
              </div>
            </div>

            {/* Detailed Analysis */}
            <div className="space-y-4">
              {ownershipAnalysis.factors.map((factor) => (
                <div key={factor.id} className={`p-4 rounded-lg border ${getStatusColor(factor.status)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(factor.status)}
                        <span className="font-semibold">{factor.name}</span>
                        <span className="text-sm font-medium">Score: {factor.score}</span>
                      </div>
                      <p className="text-sm mb-2">{factor.description}</p>
                      <p className="text-xs text-slate-600 mb-2">{factor.details}</p>
                      <p className="text-xs font-medium">
                        <strong>Recommendation:</strong> {factor.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Jurisdiction Risk Details */}
      {showDetails.jurisdiction && (
        <div className="enterprise-card">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Jurisdiction Risk Assessment</h3>
          </div>
          <div className="p-6 space-y-4">
            {jurisdictionRisk.jurisdictions.map((jurisdiction) => (
              <div key={jurisdiction.code} className={`p-4 rounded-lg border ${getStatusColor(jurisdiction.status)}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Flag className="w-4 h-4" />
                      <span className="font-semibold">{jurisdiction.country}</span>
                    </div>
                    <div className="text-sm text-slate-600">Risk Score: {jurisdiction.riskScore}/100</div>
                  </div>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                    getStatusColor(jurisdiction.status)
                  }`}>
                    {getStatusIcon(jurisdiction.status)}
                    <span className="ml-1 capitalize">{jurisdiction.status} Risk</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div><strong>FATF Rating:</strong> {jurisdiction.factors.fatfRating}</div>
                  <div><strong>Corruption Index:</strong> {jurisdiction.factors.corruptionIndex}</div>
                  <div><strong>Regulatory Environment:</strong> {jurisdiction.factors.regulatoryEnvironment}</div>
                  <div><strong>Sanctions Status:</strong> {jurisdiction.factors.sanctions}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Due Diligence Triggers */}
      <div className="enterprise-card">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Enhanced Due Diligence Assessment</h3>
            <div className="text-sm text-slate-600">
              {eddTriggers.filter(t => t.triggered).length} of {eddTriggers.length} triggers activated
            </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {eddTriggers.map((trigger) => (
            <div key={trigger.id} className={`p-4 rounded-lg border-l-4 ${
              trigger.triggered 
                ? trigger.severity === 'high' ? 'border-red-500 bg-red-50' :
                  trigger.severity === 'medium' ? 'border-amber-500 bg-amber-50' :
                  'border-blue-500 bg-blue-50'
                : 'border-slate-300 bg-slate-50'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {trigger.triggered ? (
                      <AlertTriangle className={`w-4 h-4 ${
                        trigger.severity === 'high' ? 'text-red-600' :
                        trigger.severity === 'medium' ? 'text-amber-600' :
                        'text-blue-600'
                      }`} />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-slate-400" />
                    )}
                    <span className="font-semibold text-slate-900">{trigger.description}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      trigger.triggered 
                        ? trigger.severity === 'high' ? 'bg-red-100 text-red-700' :
                          trigger.severity === 'medium' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {trigger.triggered ? 'TRIGGERED' : 'CLEAR'}
                    </span>
                  </div>
                  <div className="text-sm text-slate-600 mb-1">
                    <strong>Threshold:</strong> {trigger.threshold}
                  </div>
                  <div className="text-sm text-slate-700">
                    <strong>Required Action:</strong> {trigger.action}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Additional risk analysis complete. {eddTriggers.filter(t => t.triggered).length} EDD triggers require attention.
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setSelectedAnalysis('summary')}
            className="enterprise-button-secondary"
          >
            <FileText className="w-4 h-4 mr-2" />
            Generate Summary
          </button>
          <button
            onClick={() => onUpdate({
              financialIrregularities,
              ownershipAnalysis,
              jurisdictionRisk,
              eddTriggers: eddTriggers.filter(t => t.triggered),
              overallRiskLevel: 'medium'
            })}
            className="enterprise-button-primary"
          >
            Continue Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdditionalRiskFactors;

