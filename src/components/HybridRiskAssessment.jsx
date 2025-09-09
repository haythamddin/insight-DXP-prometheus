import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Shield, Brain, Calculator, FileText, Eye, Download, Clock, User } from 'lucide-react';

const HybridRiskAssessment = ({ extractedData, validationResults, isPreviewMode, onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showEvidence, setShowEvidence] = useState({});
  const [auditLog, setAuditLog] = useState([]);

  // Rule-Based Engine Configuration
  const ruleEngine = {
    version: "v2.1.3",
    timestamp: new Date().toISOString(),
    rules: [
      {
        id: 'credit_score',
        factor: 'Credit Score',
        condition: '< 600',
        points: 25,
        source: 'AECB API',
        confidence: 95,
        currentValue: 580,
        triggered: true,
        evidence: 'AECB Credit Report - Score: 580/850',
        description: 'Credit score below minimum threshold indicates higher default risk'
      },
      {
        id: 'debt_equity_ratio',
        factor: 'Debt-to-Equity Ratio',
        condition: '> 3.0',
        points: 15,
        source: 'Financial Statements',
        confidence: 88,
        currentValue: 3.4,
        triggered: true,
        evidence: 'Balance Sheet Analysis - D/E Ratio: 3.4:1',
        description: 'High leverage indicates potential financial stress'
      },
      {
        id: 'cash_flow_volatility',
        factor: 'Cash Flow Volatility',
        condition: '= High',
        points: 10,
        source: 'Bank Statements',
        confidence: 92,
        currentValue: 'High',
        triggered: true,
        evidence: '3-month bank statement analysis showing 45% variance',
        description: 'Irregular cash flows suggest business instability'
      },
      {
        id: 'tax_compliance',
        factor: 'Tax Compliance',
        condition: '= Poor',
        points: 20,
        source: 'FTA Records',
        confidence: 100,
        currentValue: 'Poor',
        triggered: true,
        evidence: 'FTA compliance check - 2 late filings in 12 months',
        description: 'Poor tax compliance history indicates regulatory risk'
      },
      {
        id: 'aml_risk',
        factor: 'AML Risk Level',
        condition: '= Moderate',
        points: 10,
        source: 'AML Screening',
        confidence: 85,
        currentValue: 'Moderate',
        triggered: true,
        evidence: 'Industry classification: Trading (moderate AML risk)',
        description: 'Trading sector has moderate inherent AML risk'
      },
      {
        id: 'beneficial_ownership',
        factor: 'Beneficial Ownership',
        condition: '= Opaque',
        points: 10,
        source: 'Corporate Records',
        confidence: 78,
        currentValue: 'Clear',
        triggered: false,
        evidence: 'All beneficial owners >25% clearly identified',
        description: 'Transparent ownership structure reduces risk'
      },
      {
        id: 'country_fatf',
        factor: 'Country FATF Status',
        condition: '= Greylist',
        points: 10,
        source: 'FATF Database',
        confidence: 100,
        currentValue: 'Compliant',
        triggered: false,
        evidence: 'UAE - FATF Largely Compliant status',
        description: 'Country has strong AML/CFT framework'
      },
      {
        id: 'sanctions_match',
        factor: 'Sanctions Screening',
        condition: '= Match',
        points: 'HARD_REJECT',
        source: 'OFAC/UN/EU Lists',
        confidence: 100,
        currentValue: 'Clear',
        triggered: false,
        evidence: 'No matches found in global sanctions databases',
        description: 'Clean sanctions screening result'
      }
    ]
  };

  // Calculate Rule-Based Score
  const calculateRuleScore = () => {
    const triggeredRules = ruleEngine.rules.filter(rule => rule.triggered && rule.points !== 'HARD_REJECT');
    const totalPoints = triggeredRules.reduce((sum, rule) => sum + rule.points, 0);
    return Math.min(totalPoints, 100);
  };

  // AI Contextual Analysis
  const aiAnalysis = {
    baseScore: 68,
    contextualDelta: +5,
    finalAdjustment: +5,
    confidence: 87,
    decision: 'Needs Review',
    justification: `Based on Basel III framework analysis, the entity shows moderate risk indicators. While credit metrics are concerning (AECB score 580), the company demonstrates operational stability through consistent trading activities and transparent ownership structure. The recent expansion into new markets (evidenced in trade license amendments) suggests growth potential but requires enhanced monitoring. Recommend manual review with focus on cash flow projections and debt service capacity.`,
    keyFactors: [
      { factor: 'Credit History', impact: '+3', reasoning: 'Recent improvement trend in payment patterns' },
      { factor: 'Business Model', impact: '+2', reasoning: 'Established trading relationships with major suppliers' },
      { factor: 'Market Position', impact: '0', reasoning: 'Stable market share in competitive sector' }
    ],
    documentSpans: [
      { document: 'Trade License', text: 'Al Noor Trading LLC - Established 2019', relevance: 'Business maturity indicator' },
      { document: 'Bank Statement', text: 'Regular monthly receipts from 5 major clients', relevance: 'Revenue stability' },
      { document: 'MOA', text: 'Authorized capital AED 500,000 - Paid up AED 300,000', relevance: 'Capitalization level' }
    ]
  };

  // Final Score Calculation
  const ruleScore = calculateRuleScore();
  const finalScore = Math.min(Math.max(ruleScore + aiAnalysis.contextualDelta, 0), 100);

  // Decision Logic
  const getDecision = (score) => {
    if (ruleEngine.rules.find(r => r.id === 'sanctions_match' && r.triggered)) {
      return { decision: 'HARD_REJECT', reason: 'Sanctions Match', color: 'red' };
    }
    if (score <= 40) return { decision: 'Auto Approve', reason: 'Low Risk', color: 'emerald' };
    if (score <= 75) return { decision: 'Manual Review', reason: 'Medium Risk', color: 'amber' };
    return { decision: 'Auto Reject', reason: 'High Risk', color: 'red' };
  };

  // Model Alignment Check
  const checkAlignment = () => {
    const scoreDiff = Math.abs(ruleScore - aiAnalysis.baseScore);
    const ruleDecision = getDecision(ruleScore);
    const aiDecision = getDecision(aiAnalysis.baseScore);
    
    if (scoreDiff > 20) {
      return { status: 'disagreement', message: 'Model Disagreement → Manual Review', color: 'red' };
    }
    if (ruleDecision.decision !== aiDecision.decision) {
      return { status: 'disagreement', message: 'Decision Mismatch → Manual Review', color: 'amber' };
    }
    return { status: 'aligned', message: 'Models Aligned ✓', color: 'emerald' };
  };

  const decision = getDecision(finalScore);
  const alignment = checkAlignment();

  // Initialize audit log
  useEffect(() => {
    const initAuditLog = [
      {
        timestamp: new Date(Date.now() - 5000).toISOString(),
        action: 'Rule Engine Evaluation',
        type: 'System',
        source: `Rule Engine ${ruleEngine.version}`,
        details: `Evaluated ${ruleEngine.rules.length} rules, ${ruleEngine.rules.filter(r => r.triggered).length} triggered`,
        analyst: 'System Agent'
      },
      {
        timestamp: new Date(Date.now() - 3000).toISOString(),
        action: 'AI Contextual Analysis',
        type: 'AI',
        source: 'LLM Risk Evaluator',
        details: `Generated contextual score with ${aiAnalysis.confidence}% confidence`,
        analyst: 'AI Agent'
      },
      {
        timestamp: new Date(Date.now() - 1000).toISOString(),
        action: 'Score Reconciliation',
        type: 'System',
        source: 'Hybrid Engine',
        details: `Final score: ${finalScore}, Decision: ${decision.decision}, Alignment: ${alignment.status}`,
        analyst: 'System Agent'
      }
    ];
    setAuditLog(initAuditLog);
  }, [finalScore, decision.decision, alignment.status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const toggleEvidence = (ruleId) => {
    setShowEvidence(prev => ({
      ...prev,
      [ruleId]: !prev[ruleId]
    }));
  };

  if (isProcessing) {
    return (
      <div className="enterprise-card p-8">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Hybrid Risk Assessment in Progress</h3>
          <p className="text-slate-600 mb-6">
            Executing deterministic rules engine and AI contextual analysis...
          </p>
          <div className="space-y-2 text-sm text-slate-500">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span>Evaluating rule-based factors</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <span>Running AI contextual analysis</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <span>Reconciling model outputs</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
              <span>Generating audit trail</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hard Stop Banner */}
      {ruleEngine.rules.find(r => r.id === 'sanctions_match' && r.triggered) && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-red-600" />
            <div>
              <div className="font-semibold text-red-900">HARD STOP - Sanctions Match Detected</div>
              <div className="text-sm text-red-700">Immediate rejection required regardless of other risk factors</div>
            </div>
            <div className="ml-auto">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-200">
                HARD REJECT
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Hybrid Risk Assessment</h2>
            <p className="text-slate-600">
              Deterministic rule engine with AI contextual overlay for auditable risk scoring
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-slate-900 mb-1">{finalScore}</div>
            <div className="text-sm text-slate-600">Final Risk Score</div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${
              alignment.status === 'aligned' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
              'bg-red-100 text-red-800 border border-red-200'
            }`}>
              {alignment.message}
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border p-2 flex space-x-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 nav-button ${activeTab === 'overview' ? 'nav-button-active bg-blue-600' : 'nav-button-inactive'}`}
        >
          <Eye className="w-4 h-4 mr-2" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex-1 nav-button ${activeTab === 'rules' ? 'nav-button-active bg-emerald-600' : 'nav-button-inactive'}`}
        >
          <Calculator className="w-4 h-4 mr-2" />
          Rule-Based Engine
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 nav-button ${activeTab === 'ai' ? 'nav-button-active bg-purple-600' : 'nav-button-inactive'}`}
        >
          <Brain className="w-4 h-4 mr-2" />
          AI Contextual
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`flex-1 nav-button ${activeTab === 'audit' ? 'nav-button-active bg-orange-600' : 'nav-button-inactive'}`}
        >
          <FileText className="w-4 h-4 mr-2" />
          Audit Trail
        </button>
      </div>

      {/* Tab Content */}
      <div className="enterprise-card p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Score Visualization */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Donut Chart */}
              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-4">
                  <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={finalScore <= 40 ? '#10b981' : finalScore <= 75 ? '#f59e0b' : '#ef4444'}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(finalScore / 100) * 251.2} 251.2`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-slate-900">{finalScore}</div>
                      <div className="text-sm text-slate-600">Risk Score</div>
                    </div>
                  </div>
                </div>
                <div className={`text-lg font-semibold ${
                  finalScore <= 40 ? 'text-emerald-600' : finalScore <= 75 ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {finalScore <= 40 ? 'Low Risk' : finalScore <= 75 ? 'Medium Risk' : 'High Risk'}
                </div>
              </div>

              {/* Decision Threshold Rail */}
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-900">Decision Thresholds</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <span className="font-medium text-emerald-800">0-40: Auto Approve</span>
                    <span className="text-sm text-emerald-600">Low Risk</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <span className="font-medium text-amber-800">41-75: Manual Review</span>
                    <span className="text-sm text-amber-600">Medium Risk</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-200">
                    <span className="font-medium text-red-800">76-100: Auto Reject</span>
                    <span className="text-sm text-red-600">High Risk</span>
                  </div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${
                  decision.color === 'emerald' ? 'bg-emerald-50 border-emerald-300' :
                  decision.color === 'amber' ? 'bg-amber-50 border-amber-300' :
                  'bg-red-50 border-red-300'
                }`}>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${
                      decision.color === 'emerald' ? 'text-emerald-800' :
                      decision.color === 'amber' ? 'text-amber-800' :
                      'text-red-800'
                    }`}>
                      {decision.decision}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">{decision.reason}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-900">Risk-Increasing Factors</h4>
                {ruleEngine.rules.filter(r => r.triggered && r.points !== 'HARD_REJECT').map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                    <span className="text-sm font-medium text-red-800">{rule.factor}</span>
                    <span className="text-sm font-bold text-red-600">+{rule.points}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-900">Risk-Reducing Factors</h4>
                {ruleEngine.rules.filter(r => !r.triggered && r.points !== 'HARD_REJECT').map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                    <span className="text-sm font-medium text-emerald-800">{rule.factor}</span>
                    <span className="text-sm font-bold text-emerald-600">✓ Clear</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Rule-Based Engine Results</h3>
              <div className="text-sm text-slate-600">
                Rule Score: <span className="font-bold text-slate-900">{ruleScore}/100</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Factor</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Condition</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">Points</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Source</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">Confidence</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">Evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {ruleEngine.rules.map(rule => (
                    <React.Fragment key={rule.id}>
                      <tr className={`border-b border-slate-100 ${rule.triggered ? 'bg-red-50' : 'bg-emerald-50'}`}>
                        <td className="py-3 px-4 font-medium text-slate-900">{rule.factor}</td>
                        <td className="py-3 px-4 text-slate-700">{rule.condition}</td>
                        <td className="py-3 px-4 text-center">
                          {rule.points === 'HARD_REJECT' ? (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              REJECT
                            </span>
                          ) : rule.triggered ? (
                            <span className="font-bold text-red-600">+{rule.points}</span>
                          ) : (
                            <span className="text-emerald-600">0</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-700 text-sm">{rule.source}</td>
                        <td className="py-3 px-4 text-center text-sm">{rule.confidence}%</td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => toggleEvidence(rule.id)}
                            className="enterprise-button-secondary text-xs"
                          >
                            View Evidence
                          </button>
                        </td>
                      </tr>
                      {showEvidence[rule.id] && (
                        <tr>
                          <td colSpan="6" className="py-3 px-4 bg-slate-50 border-b border-slate-100">
                            <div className="text-sm">
                              <div className="font-medium text-slate-900 mb-1">Evidence:</div>
                              <div className="text-slate-700 mb-2">{rule.evidence}</div>
                              <div className="font-medium text-slate-900 mb-1">Description:</div>
                              <div className="text-slate-700">{rule.description}</div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">AI Contextual Analysis</h3>
              <div className="text-sm text-slate-600">
                Confidence: <span className="font-bold text-slate-900">{aiAnalysis.confidence}%</span>
              </div>
            </div>

            {/* AI Adjustments */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="enterprise-card p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{ruleScore}</div>
                  <div className="text-sm text-slate-600">Rule Score</div>
                </div>
              </div>
              <div className="enterprise-card p-4">
                <div className="text-center">
                  <div className={`text-2xl font-bold ${aiAnalysis.contextualDelta >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {aiAnalysis.contextualDelta >= 0 ? '+' : ''}{aiAnalysis.contextualDelta}
                  </div>
                  <div className="text-sm text-slate-600">AI Delta</div>
                </div>
              </div>
              <div className="enterprise-card p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{finalScore}</div>
                  <div className="text-sm text-slate-600">Final Score</div>
                </div>
              </div>
            </div>

            {/* AI Justification */}
            <div className="enterprise-card p-4">
              <h4 className="font-semibold text-slate-900 mb-3">AI Analysis & Justification</h4>
              <p className="text-slate-700 leading-relaxed">{aiAnalysis.justification}</p>
            </div>

            {/* Key Factors */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900">Contextual Adjustments</h4>
              {aiAnalysis.keyFactors.map((factor, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="font-medium text-slate-900">{factor.factor}</span>
                  <div className="flex items-center space-x-3">
                    <span className={`font-bold ${
                      factor.impact.startsWith('+') ? 'text-red-600' : 
                      factor.impact.startsWith('-') ? 'text-emerald-600' : 'text-slate-600'
                    }`}>
                      {factor.impact}
                    </span>
                    <span className="text-sm text-slate-600">{factor.reasoning}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Document References */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900">Supporting Document Spans</h4>
              {aiAnalysis.documentSpans.map((span, index) => (
                <div key={index} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-blue-900">{span.document}</div>
                      <div className="text-sm text-blue-700 italic mt-1">"{span.text}"</div>
                      <div className="text-xs text-blue-600 mt-1">{span.relevance}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Audit Trail & Compliance Log</h3>
              <button className="enterprise-button-secondary text-sm">
                <Download className="w-4 h-4 mr-2" />
                Download Full Log
              </button>
            </div>
            
            {/* Rule Engine Metadata */}
            <div className="enterprise-card p-4 bg-slate-50">
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div><strong>Rule Engine Version:</strong> {ruleEngine.version}</div>
                <div><strong>Evaluation Timestamp:</strong> {new Date(ruleEngine.timestamp).toLocaleString()}</div>
                <div><strong>Total Rules Evaluated:</strong> {ruleEngine.rules.length}</div>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="space-y-3">
              {auditLog.map((entry, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-slate-200">
                  <div className="flex-shrink-0">
                    {entry.type === 'System' && <Calculator className="w-5 h-5 text-blue-600" />}
                    {entry.type === 'AI' && <Brain className="w-5 h-5 text-purple-600" />}
                    {entry.type === 'Analyst' && <User className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-slate-900">{entry.action}</div>
                      <div className="text-xs text-slate-500">{new Date(entry.timestamp).toLocaleString()}</div>
                    </div>
                    <div className="text-sm text-slate-600 mt-1">{entry.details}</div>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                      <span><strong>Type:</strong> {entry.type}</span>
                      <span><strong>Source:</strong> {entry.source}</span>
                      <span><strong>Agent:</strong> {entry.analyst}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Risk assessment complete. Final score: {finalScore} ({decision.decision})
        </div>
        <button
          onClick={() => onComplete({
            finalScore,
            ruleScore,
            aiDelta: aiAnalysis.contextualDelta,
            decision: decision.decision,
            alignment: alignment.status,
            auditLog,
            ruleEngine
          })}
          className="enterprise-button-primary"
        >
          Continue to Monitoring
        </button>
      </div>
    </div>
  );
};

export default HybridRiskAssessment;

