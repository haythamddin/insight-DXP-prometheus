import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Info, TrendingUp, Shield, Brain, Calculator, Eye, EyeOff, Database, FileText, Globe, BarChart3 } from 'lucide-react';

const AutomatedRiskAssessment = ({ extractedData, validationResults, onComplete }) => {
  const [ruleBasedResult, setRuleBasedResult] = useState(null);
  const [llmResult, setLLMResult] = useState(null);
  const [discrepancy, setDiscrepancy] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCalculating, setIsCalculating] = useState(true);

  // Automated KRI mapping from document data and API calls
  const automatedKRIs = {
    annualRevenue: {
      value: 2500000,
      source: 'Financial Document',
      icon: <FileText className="w-4 h-4" />,
      status: 'verified'
    },
    debtToEquityRatio: {
      value: 2.1,
      source: 'Financial Document',
      icon: <FileText className="w-4 h-4" />,
      status: 'verified'
    },
    creditScore: {
      value: 720,
      source: 'AECB API',
      icon: <Globe className="w-4 h-4" />,
      status: 'verified'
    },
    cashFlowVolatility: {
      value: 'Medium',
      source: 'Derived Analysis',
      icon: <BarChart3 className="w-4 h-4" />,
      status: 'calculated'
    },
    amlRiskLevel: {
      value: 'Low',
      source: 'AML Screening API',
      icon: <Globe className="w-4 h-4" />,
      status: 'verified'
    },
    sanctionsMatch: {
      value: false,
      source: 'Sanctions API',
      icon: <Globe className="w-4 h-4" />,
      status: 'verified'
    },
    taxCompliance: {
      value: 'Good',
      source: 'FTA API',
      icon: <Globe className="w-4 h-4" />,
      status: 'verified'
    },
    businessSector: {
      value: 'General Trading',
      source: 'Trade License',
      icon: <FileText className="w-4 h-4" />,
      status: 'extracted'
    },
    countryRisk: {
      value: 'Low (UAE)',
      source: 'FATF Database',
      icon: <Database className="w-4 h-4" />,
      status: 'verified'
    }
  };

  // Calculate risk assessment automatically
  useEffect(() => {
    const calculateRiskAssessment = async () => {
      setIsCalculating(true);
      
      // Simulate API processing delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Rule-based scoring
      const ruleBasedScore = calculateRuleBasedScore();
      setRuleBasedResult(ruleBasedScore);
      
      // LLM-based scoring
      const llmScore = calculateLLMScore();
      setLLMResult(llmScore);
      
      // Check for discrepancies
      if (Math.abs(ruleBasedScore.score - llmScore.score) > 20) {
        setDiscrepancy({
          detected: true,
          message: `Significant discrepancy detected: Rule-based score (${ruleBasedScore.score}) differs from AI score (${llmScore.score}) by ${Math.abs(ruleBasedScore.score - llmScore.score)} points.`,
          requiresReview: true
        });
      }
      
      setIsCalculating(false);
    };

    calculateRiskAssessment();
  }, []);

  const calculateRuleBasedScore = () => {
    let score = 0;
    const rules = [];

    // Credit Score < 600 → +25 risk points
    if (automatedKRIs.creditScore.value < 600) {
      score += 25;
      rules.push({ condition: 'Credit Score < 600', points: 25, triggered: true });
    } else {
      rules.push({ condition: 'Credit Score ≥ 600', points: 0, triggered: false });
    }

    // Debt-to-Equity > 3.0 → +15
    if (automatedKRIs.debtToEquityRatio.value > 3.0) {
      score += 15;
      rules.push({ condition: 'Debt-to-Equity > 3.0', points: 15, triggered: true });
    } else {
      rules.push({ condition: 'Debt-to-Equity ≤ 3.0', points: 0, triggered: false });
    }

    // High Cash Flow Volatility → +10
    if (automatedKRIs.cashFlowVolatility.value === 'High') {
      score += 10;
      rules.push({ condition: 'High Cash Flow Volatility', points: 10, triggered: true });
    } else {
      rules.push({ condition: 'Cash Flow Volatility Normal', points: 0, triggered: false });
    }

    // Poor Tax Compliance → +20
    if (automatedKRIs.taxCompliance.value === 'Poor') {
      score += 20;
      rules.push({ condition: 'Poor Tax Compliance', points: 20, triggered: true });
    } else {
      rules.push({ condition: 'Tax Compliance Good', points: 0, triggered: false });
    }

    // AML Risk High → +20
    if (automatedKRIs.amlRiskLevel.value === 'High') {
      score += 20;
      rules.push({ condition: 'High AML Risk', points: 20, triggered: true });
    } else {
      rules.push({ condition: 'AML Risk Low/Medium', points: 0, triggered: false });
    }

    // Sanctions Match → Reject immediately
    if (automatedKRIs.sanctionsMatch.value) {
      score = 100;
      rules.push({ condition: 'Sanctions Match Found', points: 100, triggered: true });
    } else {
      rules.push({ condition: 'No Sanctions Match', points: 0, triggered: false });
    }

    // Determine decision
    let decision;
    if (score <= 40) decision = 'Auto Approve';
    else if (score <= 75) decision = 'Needs Review';
    else decision = 'Auto Reject';

    return {
      score,
      decision,
      rules,
      methodology: 'Deterministic rule-based scoring with predefined thresholds'
    };
  };

  const calculateLLMScore = () => {
    // Simulated LLM analysis with Basel III/CAMELS framework
    const score = 27; // Lower than rule-based to show discrepancy detection
    
    return {
      score,
      decision: 'Auto Approve',
      justification: `Based on comprehensive analysis using Basel III and CAMELS framework:

**Capital Adequacy (C)**: Strong capital position with AED 300K paid-up capital against AED 500K authorized, indicating 60% capitalization ratio.

**Asset Quality (A)**: General trading business with diversified revenue streams. Annual revenue of AED 2.5M demonstrates stable business operations.

**Management Quality (M)**: Clear ownership structure with UAE national majority (51%) and transparent beneficial ownership.

**Earnings (E)**: Consistent revenue generation in general trading sector with medium cash flow volatility within acceptable parameters.

**Liquidity (L)**: Adequate liquidity position based on debt-to-equity ratio of 2.1, which is manageable for trading operations.

**Sensitivity (S)**: Low sensitivity to market risk given UAE incorporation and compliance with local regulations.

**Risk Mitigation Factors**: 
- No sanctions matches found
- Good tax compliance status
- Low AML risk classification
- Strong credit score of 720
- UAE incorporation (low country risk)

**Overall Assessment**: The entity demonstrates strong fundamentals across all CAMELS criteria with minimal regulatory concerns.`,
      confidence: 85,
      framework: 'Basel III & CAMELS'
    };
  };

  const getRiskColor = (score) => {
    if (score <= 40) return 'text-green-600 bg-green-50 border-green-200';
    if (score <= 75) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRiskLabel = (score) => {
    if (score <= 40) return 'Low Risk';
    if (score <= 75) return 'Medium Risk';
    return 'High Risk';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-50 border-green-200';
      case 'calculated': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'extracted': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Risk Assessment</h2>
            <p className="text-gray-600">
              AI-powered risk analysis with comprehensive scoring breakdown and decision transparency
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-8 h-8 text-blue-600" />
            <div className="text-right">
              <div className="text-sm text-gray-500">Company</div>
              <div className="font-semibold">{extractedData?.companyName || 'Al Noor Trading LLC'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Automated KRI Display */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          Key Risk Indicators (KRIs) - Automated Mapping
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(automatedKRIs).map(([key, kri]) => (
            <div key={key} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {kri.icon}
                  <span className="text-sm font-medium text-gray-700">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(kri.status)}`}>
                  {kri.status}
                </div>
              </div>
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {typeof kri.value === 'boolean' ? (kri.value ? 'Yes' : 'No') : 
                 typeof kri.value === 'number' ? kri.value.toLocaleString() : kri.value}
              </div>
              <div className="text-xs text-gray-500">
                Source: {kri.source}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Assessment Results */}
      {isCalculating ? (
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Risk Assessment</h3>
          <p className="text-gray-600">
            Analyzing KRIs through rule-based engine and AI contextual framework...
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Rule-Based Engine Panel */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <Calculator className="w-5 h-5 mr-2 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Rule-Based Score</h3>
            </div>
            
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">{ruleBasedResult?.score}</div>
              <div className="text-sm text-gray-600">Deterministic factors</div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-900 mb-2">Rule Conditions Applied:</h4>
              {ruleBasedResult?.rules.map((rule, index) => (
                <div key={index} className={`flex items-center justify-between p-2 rounded ${
                  rule.triggered ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
                }`}>
                  <span className="text-sm">{rule.condition}</span>
                  <span className={`text-sm font-medium ${rule.triggered ? 'text-red-600' : 'text-green-600'}`}>
                    {rule.triggered ? `+${rule.points}` : '0'} pts
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <div className="text-sm text-gray-600">
                <strong>Decision Thresholds:</strong><br/>
                0-40: Auto Approve | 41-75: Needs Review | 76-100: Auto Reject
              </div>
            </div>
          </div>

          {/* LLM Risk Evaluator Panel */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <Brain className="w-5 h-5 mr-2 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">LLM Score</h3>
            </div>
            
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">{llmResult?.score}</div>
              <div className="text-sm text-gray-600">Contextual AI analysis</div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Framework:</span>
                <span className="text-sm text-gray-600">{llmResult?.framework}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Confidence:</span>
                <span className="text-sm text-gray-600">{llmResult?.confidence}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Recommendation:</span>
                <span className={`text-sm px-2 py-1 rounded-full border ${
                  llmResult?.decision === 'Auto Approve' ? 'text-green-600 bg-green-50 border-green-200' :
                  llmResult?.decision === 'Needs Review' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                  'text-red-600 bg-red-50 border-red-200'
                }`}>
                  {llmResult?.decision}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="mt-4 w-full flex items-center justify-center text-blue-600 hover:text-blue-700 transition-colors border border-blue-200 rounded-lg py-2"
            >
              {showExplanation ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />}
              {showExplanation ? 'Hide' : 'View'} Basel III/CAMELS Analysis
            </button>
          </div>
        </div>
      )}

      {/* Detailed LLM Justification */}
      {showExplanation && llmResult && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Risk Intelligence - Detailed Analysis</h3>
          <div className="prose max-w-none text-sm text-gray-700 whitespace-pre-line">
            {llmResult.justification}
          </div>
        </div>
      )}

      {/* Discrepancy Detection */}
      {discrepancy?.detected && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center mb-3">
            <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
            <h3 className="text-lg font-semibold text-red-800">Discrepancy Detected - Manual Review Required</h3>
          </div>
          <p className="text-red-700 mb-4">{discrepancy.message}</p>
          <div className="bg-white border border-red-300 rounded p-3">
            <div className="text-sm text-red-800">
              <strong>Action Required:</strong> This case has been automatically flagged for human review due to significant 
              scoring discrepancy between rule-based and AI analysis. A compliance officer will review the assessment.
            </div>
          </div>
        </div>
      )}

      {/* Final Decision Panel */}
      {ruleBasedResult && llmResult && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Final Assessment</h3>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {Math.round((ruleBasedResult.score + llmResult.score) / 2)}
              </div>
              <div className="text-sm text-gray-600">Combined Score</div>
            </div>
            <div className="text-center">
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${
                getRiskColor(Math.round((ruleBasedResult.score + llmResult.score) / 2))
              }`}>
                {getRiskLabel(Math.round((ruleBasedResult.score + llmResult.score) / 2))}
              </div>
            </div>
            <div className="text-center">
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${
                discrepancy?.detected ? 'text-red-600 bg-red-50 border-red-200' : 
                ruleBasedResult.decision === 'Auto Approve' ? 'text-green-600 bg-green-50 border-green-200' :
                ruleBasedResult.decision === 'Needs Review' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                'text-red-600 bg-red-50 border-red-200'
              }`}>
                {discrepancy?.detected ? 'Manual Review Required' : ruleBasedResult.decision}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Assessment completed using hybrid rule-based and AI contextual analysis
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => window.history.back()}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back to Validation
              </button>
              <button
                onClick={() => onComplete({
                  ruleBasedResult,
                  llmResult,
                  discrepancy,
                  finalScore: Math.round((ruleBasedResult.score + llmResult.score) / 2),
                  finalDecision: discrepancy?.detected ? 'Manual Review Required' : ruleBasedResult.decision,
                  automatedKRIs
                })}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Proceed to Human Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomatedRiskAssessment;

