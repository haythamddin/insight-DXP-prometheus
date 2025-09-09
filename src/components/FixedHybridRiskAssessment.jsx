import React, { useState, useEffect, useCallback } from 'react';
import { AlertTriangle, CheckCircle, Shield, Brain, Calculator, FileText, Eye, Download, Clock, User, Play, Settings } from 'lucide-react';
import PolicyConfiguration from './PolicyConfiguration';

const FixedHybridRiskAssessment = ({ extractedData, validationResults, isPreviewMode, onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showEvidence, setShowEvidence] = useState({});
  const [auditLog, setAuditLog] = useState([]);
  const [testMode, setTestMode] = useState(null);
  const [currentPolicy, setCurrentPolicy] = useState(null);
  const [hasCompleted, setHasCompleted] = useState(false);

  // Policy Configuration
  const policyVersion = "v2.2.0";
  const policyTimestamp = new Date().toISOString();

  // Decision Thresholds (Policy-Versioned)
  const thresholds = {
    autoApprove: 40,
    manualReview: 75,
    autoReject: 100
  };

  // Rule Engine Configuration with Fixed Weights
  const ruleEngine = {
    version: policyVersion,
    timestamp: policyTimestamp,
    rules: [
      {
        id: 'credit_score',
        factor: 'Credit Score',
        condition: '< 600',
        points: 25,
        source: 'AECB API',
        confidence: 95,
        currentValue: testMode === 'testA' ? 580 : testMode === 'testB' ? 620 : testMode === 'testC' ? 580 : 580,
        triggered: testMode === 'testA' ? true : testMode === 'testB' ? false : testMode === 'testC' ? true : true,
        evidence: 'AECB Credit Report - Score: 580/850',
        description: 'Credit score below minimum threshold indicates higher default risk',
        type: 'risk_increasing'
      },
      {
        id: 'debt_equity_ratio',
        factor: 'Debt-to-Equity Ratio',
        condition: '> 3.0',
        points: 15,
        source: 'Financial Statements',
        confidence: 88,
        currentValue: testMode === 'testA' ? 3.4 : testMode === 'testB' ? 2.1 : testMode === 'testC' ? 3.4 : 3.4,
        triggered: testMode === 'testA' ? true : testMode === 'testB' ? false : testMode === 'testC' ? true : true,
        evidence: 'Balance Sheet Analysis - D/E Ratio: 3.4:1',
        description: 'High leverage indicates potential financial stress',
        type: 'risk_increasing'
      },
      {
        id: 'cash_flow_volatility',
        factor: 'Cash Flow Volatility',
        condition: '= High',
        points: 10,
        source: 'Bank Statements',
        confidence: 92,
        currentValue: testMode === 'testA' ? 'High' : testMode === 'testB' ? 'Low' : testMode === 'testC' ? 'High' : 'High',
        triggered: testMode === 'testA' ? true : testMode === 'testB' ? false : testMode === 'testC' ? true : true,
        evidence: '3-month bank statement analysis showing 45% variance',
        description: 'Irregular cash flows suggest business instability',
        type: 'risk_increasing'
      },
      {
        id: 'tax_compliance',
        factor: 'Tax Compliance',
        condition: '= Poor',
        points: 20,
        source: 'FTA Records',
        confidence: 100,
        currentValue: testMode === 'testA' ? 'Good' : testMode === 'testB' ? 'Good' : testMode === 'testC' ? 'Poor' : 'Good',
        triggered: testMode === 'testA' ? false : testMode === 'testB' ? false : testMode === 'testC' ? true : false,
        evidence: 'FTA compliance check - No late filings in 12 months',
        description: 'Good tax compliance history reduces regulatory risk',
        type: 'risk_reducing'
      },
      {
        id: 'aml_risk',
        factor: 'AML Risk Level',
        condition: '= Moderate/High',
        points: 10, // Moderate = 10, High = 20
        source: 'AML Screening',
        confidence: 85,
        currentValue: testMode === 'testA' ? 'Low' : testMode === 'testB' ? 'Low' : testMode === 'testC' ? 'Moderate' : 'Low',
        triggered: testMode === 'testA' ? false : testMode === 'testB' ? false : testMode === 'testC' ? true : false,
        evidence: 'Industry classification: Trading (low AML risk)',
        description: 'Low AML risk sector reduces compliance concerns',
        type: 'risk_reducing'
      },
      {
        id: 'beneficial_ownership',
        factor: 'Beneficial Ownership',
        condition: 'Opaque/Unclear vs Verified/Transparent',
        points: 10, // Opaque = +10, Verified = -5
        source: 'Corporate Records',
        confidence: 78,
        currentValue: testMode === 'testA' ? 'Opaque' : testMode === 'testB' ? 'Verified' : testMode === 'testC' ? 'Opaque' : 'Verified',
        triggered: testMode === 'testA' ? true : testMode === 'testB' ? false : testMode === 'testC' ? true : false,
        evidence: testMode === 'testA' || testMode === 'testC' ? 'Complex ownership structure with offshore entities' : 'All beneficial owners >25% clearly identified',
        description: testMode === 'testA' || testMode === 'testC' ? 'Opaque ownership structure increases risk' : 'Transparent ownership structure reduces risk',
        type: testMode === 'testA' || testMode === 'testC' ? 'risk_increasing' : 'risk_reducing',
        actualPoints: testMode === 'testA' || testMode === 'testC' ? 10 : -5
      },
      {
        id: 'country_fatf',
        factor: 'Country FATF Status',
        condition: 'Greylist vs Whitelist/Compliant',
        points: 10, // Greylist = +10, Compliant = -5
        source: 'FATF Database',
        confidence: 100,
        currentValue: testMode === 'testA' ? 'Greylist' : testMode === 'testB' ? 'Compliant' : testMode === 'testC' ? 'Greylist' : 'Compliant',
        triggered: testMode === 'testA' ? true : testMode === 'testB' ? false : testMode === 'testC' ? true : false,
        evidence: testMode === 'testA' || testMode === 'testC' ? 'Country on FATF greylist - enhanced monitoring required' : 'UAE - FATF Largely Compliant status',
        description: testMode === 'testA' || testMode === 'testC' ? 'Greylist country increases compliance risk' : 'Compliant country has strong AML/CFT framework',
        type: testMode === 'testA' || testMode === 'testC' ? 'risk_increasing' : 'risk_reducing',
        actualPoints: testMode === 'testA' || testMode === 'testC' ? 10 : -5
      },
      {
        id: 'sanctions_match',
        factor: 'Sanctions Screening',
        condition: 'Match',
        points: 'HARD_REJECT',
        source: 'OFAC/UN/EU Lists',
        confidence: 100,
        currentValue: testMode === 'testC' ? 'Match' : 'Clear',
        triggered: testMode === 'testC' ? true : false,
        evidence: testMode === 'testC' ? 'MATCH FOUND: Entity appears on OFAC sanctions list' : 'No matches found in global sanctions databases',
        description: testMode === 'testC' ? 'HARD STOP: Sanctions match requires immediate rejection' : 'Clean sanctions screening result',
        type: 'hard_stop'
      }
    ]
  };

  // Calculate Rule Score
  const calculateRuleScore = () => {
    const applicableRules = ruleEngine.rules.filter(rule => rule.points !== 'HARD_REJECT');
    let totalPoints = 0;
    
    applicableRules.forEach(rule => {
      if (rule.triggered) {
        if (rule.actualPoints !== undefined) {
          totalPoints += rule.actualPoints;
        } else {
          totalPoints += rule.points;
        }
      }
    });
    
    return Math.max(0, Math.min(totalPoints, 100));
  };

  // AI Contextual Analysis with Bounded Delta
  const aiAnalysis = {
    rawScore: testMode === 'testA' ? 68 : testMode === 'testB' ? 70 : testMode === 'testC' ? 75 : 68,
    delta: testMode === 'testA' ? 5 : testMode === 'testB' ? 10 : testMode === 'testC' ? 8 : 5,
    confidence: 87,
    justification: `Basel III framework analysis indicates ${testMode === 'testA' ? 'moderate' : testMode === 'testB' ? 'elevated' : 'high'} risk profile. Entity demonstrates ${testMode === 'testA' ? 'operational stability' : testMode === 'testB' ? 'mixed indicators' : 'significant concerns'} through trading activities. ${testMode === 'testA' ? 'Recommend standard monitoring.' : testMode === 'testB' ? 'Requires enhanced due diligence.' : 'Immediate escalation required.'}`,
    adjustments: [
      { factor: 'Credit History', impact: testMode === 'testA' ? '+3' : testMode === 'testB' ? '+5' : '+4', reasoning: 'Recent payment pattern analysis' },
      { factor: 'Business Model', impact: testMode === 'testA' ? '+2' : testMode === 'testB' ? '+3' : '+2', reasoning: 'Trading relationship stability assessment' },
      { factor: 'Market Position', impact: testMode === 'testA' ? '0' : testMode === 'testB' ? '+2' : '+2', reasoning: 'Competitive positioning evaluation' }
    ],
    documentSpans: [
      { document: 'Trade License', text: 'Al Noor Trading LLC - Established 2019', relevance: 'Business maturity indicator' },
      { document: 'Bank Statement', text: 'Regular monthly receipts from 5 major clients', relevance: 'Revenue stability' },
      { document: 'MOA', text: 'Authorized capital AED 500,000 - Paid up AED 300,000', relevance: 'Capitalization level' }
    ]
  };

  // Scoring Kernel Implementation
  const ruleScore = calculateRuleScore();
  const aiDelta = Math.max(-20, Math.min(aiAnalysis.delta, 20)); // Clamp to ±20
  const finalScore = Math.max(0, Math.min(ruleScore + aiDelta, 100));

  // Decision Logic with Proper Precedence
  const getDecision = () => {
    // 1. Hard Stop Check (highest precedence)
    const sanctionsMatch = ruleEngine.rules.find(r => r.id === 'sanctions_match' && r.triggered);
    if (sanctionsMatch) {
      return { 
        decision: 'Auto Reject', 
        reason: 'Hard Stop: Sanctions match', 
        color: 'red',
        type: 'hard_stop'
      };
    }

    // 2. Model Disagreement Check
    const scoreDiff = Math.abs(aiAnalysis.rawScore - ruleScore);
    const ruleDecisionBand = getRiskBand(ruleScore);
    const aiDecisionBand = getRiskBand(aiAnalysis.rawScore);
    
    if (scoreDiff > 20 || ruleDecisionBand !== aiDecisionBand) {
      return { 
        decision: 'Manual Review', 
        reason: 'Model disagreement', 
        color: 'amber',
        type: 'disagreement'
      };
    }

    // 3. Normal Decision by Band
    if (finalScore <= thresholds.autoApprove) {
      return { decision: 'Auto Approve', reason: 'Low risk', color: 'emerald', type: 'normal' };
    }
    if (finalScore <= thresholds.manualReview) {
      return { decision: 'Manual Review', reason: 'Medium risk', color: 'amber', type: 'normal' };
    }
    return { decision: 'Auto Reject', reason: 'High risk', color: 'red', type: 'normal' };
  };

  const getRiskBand = (score) => {
    if (score <= thresholds.autoApprove) return 'low';
    if (score <= thresholds.manualReview) return 'medium';
    return 'high';
  };

  const decision = getDecision();

  // Test Mode Functions
  const runTest = (testType) => {
    setTestMode(testType);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  // Initialize audit log
  useEffect(() => {
    const initAuditLog = [
      {
        timestamp: new Date(Date.now() - 5000).toISOString(),
        action: 'Rule Engine Evaluation',
        type: 'System',
        source: `Rule Engine ${policyVersion}`,
        details: `Policy: ${policyVersion} | Rules evaluated: ${ruleEngine.rules.length} | Triggered: ${ruleEngine.rules.filter(r => r.triggered).length} | Rule Score: ${ruleScore}`,
        analyst: 'System Agent'
      },
      {
        timestamp: new Date(Date.now() - 3000).toISOString(),
        action: 'AI Contextual Analysis',
        type: 'AI',
        source: 'LLM Risk Evaluator',
        details: `AI Raw Score: ${aiAnalysis.rawScore} | Delta: ${aiDelta} | Confidence: ${aiAnalysis.confidence}%`,
        analyst: 'AI Agent'
      },
      {
        timestamp: new Date(Date.now() - 1000).toISOString(),
        action: 'Score Reconciliation',
        type: 'System',
        source: 'Hybrid Engine',
        details: `Rule: ${ruleScore} + AI Delta: ${aiDelta} = Final: ${finalScore} | Decision: ${decision.decision} | Reason: ${decision.reason}`,
        analyst: 'System Agent'
      }
    ];
    
    if (decision.type === 'hard_stop') {
      initAuditLog.push({
        timestamp: new Date().toISOString(),
        action: 'Hard Stop Triggered',
        type: 'System',
        source: 'Sanctions Override',
        details: 'Sanctions match detected - immediate rejection enforced',
        analyst: 'System Agent'
      });
    }
    
    setAuditLog(initAuditLog);
  }, [ruleScore, aiDelta, finalScore, decision, policyVersion]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, [testMode]);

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
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            {testMode ? `Running Test ${testMode.toUpperCase()}` : 'Hybrid Risk Assessment in Progress'}
          </h3>
          <p className="text-slate-600 mb-6">
            Executing policy-versioned deterministic rules engine and AI contextual analysis...
          </p>
          <div className="space-y-2 text-sm text-slate-500">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span>Applying policy {policyVersion} rules</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <span>Running bounded AI contextual analysis</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <span>Applying decision precedence logic</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
              <span>Generating compliance audit trail</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hard Stop Banner */}
      {decision.type === 'hard_stop' && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-red-600" />
            <div>
              <div className="font-semibold text-red-900">HARD STOP - Sanctions Match Detected</div>
              <div className="text-sm text-red-700">Immediate rejection required - overrides all other risk factors</div>
            </div>
            <div className="ml-auto">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-200">
                AUTO REJECT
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
              Policy-versioned deterministic rules with bounded AI contextual overlay
            </p>
            <div className="text-sm text-slate-500 mt-2">
              Policy Version: <span className="font-medium">{policyVersion}</span> | 
              Evaluated: <span className="font-medium">{new Date(policyTimestamp).toLocaleString()}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-slate-900 mb-1">{finalScore}</div>
            <div className="text-sm text-slate-600">Final Risk Score</div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 border ${
              decision.color === 'emerald' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
              decision.color === 'amber' ? 'bg-amber-100 text-amber-800 border-amber-200' :
              'bg-red-100 text-red-800 border-red-200'
            }`}>
              {decision.decision}
            </div>
          </div>
        </div>
      </div>

      {/* Test Controls */}
      <div className="enterprise-card p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-slate-700">Sanity Tests:</div>
          <div className="flex space-x-2">
            <button
              onClick={() => runTest('testA')}
              className="enterprise-button-secondary text-xs"
            >
              <Play className="w-3 h-3 mr-1" />
              Test A (Normal)
            </button>
            <button
              onClick={() => runTest('testB')}
              className="enterprise-button-secondary text-xs"
            >
              <Play className="w-3 h-3 mr-1" />
              Test B (Disagreement)
            </button>
            <button
              onClick={() => runTest('testC')}
              className="enterprise-button-secondary text-xs"
            >
              <Play className="w-3 h-3 mr-1" />
              Test C (Hard Stop)
            </button>
            <button
              onClick={() => setTestMode(null)}
              className="enterprise-button-secondary text-xs"
            >
              Reset
            </button>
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
        <button
          onClick={() => setActiveTab('policy')}
          className={`flex-1 nav-button ${activeTab === 'policy' ? 'nav-button-active bg-indigo-600' : 'nav-button-inactive'}`}
        >
          <Settings className="w-4 h-4 mr-2" />
          Policy Config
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
                      <div className="text-sm text-slate-600">Final Score</div>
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
                <h4 className="font-semibold text-slate-900">Decision Thresholds (Policy {policyVersion})</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <span className="font-medium text-emerald-800">0-{thresholds.autoApprove}: Auto Approve</span>
                    <span className="text-sm text-emerald-600">Low Risk</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <span className="font-medium text-amber-800">{thresholds.autoApprove + 1}-{thresholds.manualReview}: Manual Review</span>
                    <span className="text-sm text-amber-600">Medium Risk</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-200">
                    <span className="font-medium text-red-800">{thresholds.manualReview + 1}-{thresholds.autoReject}: Auto Reject</span>
                    <span className="text-sm text-red-600">High Risk</span>
                  </div>
                </div>
                
                {/* Single Decision Banner */}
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

            {/* Separate Risk Factors */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-900">Risk-Increasing Factors</h4>
                {ruleEngine.rules.filter(r => r.triggered && r.type === 'risk_increasing').map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                    <span className="text-sm font-medium text-red-800">{rule.factor}</span>
                    <span className="text-sm font-bold text-red-600">+{rule.actualPoints || rule.points}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-900">Risk-Reducing Factors</h4>
                {ruleEngine.rules.filter(r => r.triggered && r.type === 'risk_reducing').map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                    <span className="text-sm font-medium text-emerald-800">{rule.factor}</span>
                    <span className="text-sm font-bold text-emerald-600">{rule.actualPoints || rule.points}</span>
                  </div>
                ))}
                {ruleEngine.rules.filter(r => !r.triggered && r.type === 'risk_reducing').map(rule => (
                  <div key={rule.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-sm font-medium text-slate-600">{rule.factor}</span>
                    <span className="text-sm text-slate-500">Not Applied</span>
                  </div>
                ))}
              </div>
              
              {/* AI Co-Pilot Panel */}
              <div className="space-y-4">
                <div 
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm p-4"
                  aria-label="AI Co-Pilot Risk Assessment panel"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">🤖</span>
                      <h5 className="font-semibold text-slate-900 text-sm">AI Co-Pilot Insight</h5>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => {
                          // Simulate regeneration by forcing a re-render
                          setIsProcessing(true);
                          setTimeout(() => setIsProcessing(false), 500);
                        }}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                        title="Regenerate Insight"
                      >
                        🔄
                      </button>
                      <button
                        onClick={() => setActiveTab('ai')}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                        title="View AI Analysis"
                      >
                        📊
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {finalScore <= 40 
                        ? `This entity shows a favorable risk profile (${finalScore}/100) with strong fundamentals and minimal red flags.`
                        : finalScore <= 75 
                        ? `This entity presents moderate risk (${finalScore}/100) requiring manual review due to mixed indicators.`
                        : `This entity carries elevated risk (${finalScore}/100) with multiple concerning factors identified.`
                      }
                    </p>
                    
                    <div className="space-y-2">
                      {/* Key Risk Insights */}
                      {ruleEngine.rules.filter(r => r.triggered && r.type === 'risk_increasing').slice(0, 2).map((rule, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <span className="text-sm mt-0.5">⚠️</span>
                          <span className="text-sm text-red-700 leading-relaxed">
                            {rule.factor}: {rule.currentValue} ({rule.condition})
                          </span>
                        </div>
                      ))}
                      
                      {/* Positive Factors */}
                      {ruleEngine.rules.filter(r => r.triggered && r.type === 'risk_reducing').slice(0, 1).map((rule, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <span className="text-sm mt-0.5">✅</span>
                          <span className="text-sm text-green-700 leading-relaxed">
                            {rule.factor}: Meets compliance standards
                          </span>
                        </div>
                      ))}
                      
                      {/* AI Delta Insight */}
                      {aiDelta !== 0 && (
                        <div className="flex items-start space-x-2">
                          <span className="text-sm mt-0.5">{aiDelta > 0 ? '🔍' : '🛡️'}</span>
                          <span className={`text-sm leading-relaxed ${aiDelta > 0 ? 'text-purple-700' : 'text-blue-700'}`}>
                            AI contextual analysis {aiDelta > 0 ? 'identified additional' : 'reduced'} risk factors ({aiDelta > 0 ? '+' : ''}{aiDelta} points)
                          </span>
                        </div>
                      )}
                      
                      {/* Decision Insight */}
                      <div className="flex items-start space-x-2">
                        <span className="text-sm mt-0.5">
                          {decision.decision === 'Manual Review' ? '👤' : decision.decision === 'Auto Approve' ? '✅' : '❌'}
                        </span>
                        <span className={`text-sm leading-relaxed ${
                          decision.decision === 'Manual Review' ? 'text-amber-700' :
                          decision.decision === 'Auto Approve' ? 'text-green-700' : 'text-red-700'
                        }`}>
                          Recommended action: {decision.decision}
                        </span>
                      </div>
                    </div>
                    
                    {/* Quick Actions */}
                    <div className="pt-2 border-t border-blue-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Policy: {policyVersion}</span>
                        <button
                          onClick={() => setActiveTab('audit')}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          View Audit Trail →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Rule-Based Engine Results</h3>
              <div className="text-sm text-slate-600">
                Rule Score: <span className="font-bold text-slate-900">{ruleScore}/100</span> | 
                Policy: <span className="font-bold text-slate-900">{policyVersion}</span>
              </div>
            </div>
            
            {/* Hard Stop Rules First */}
            {ruleEngine.rules.filter(r => r.type === 'hard_stop').map(rule => (
              <div key={rule.id} className={`p-4 rounded-lg border-2 ${rule.triggered ? 'bg-red-50 border-red-300' : 'bg-emerald-50 border-emerald-200'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-red-600" />
                    <div>
                      <div className="font-semibold text-slate-900">{rule.factor}</div>
                      <div className="text-sm text-slate-600">{rule.evidence}</div>
                    </div>
                  </div>
                  <div>
                    {rule.triggered ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-200">
                        HARD STOP
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                        CLEAR
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Regular Rules Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Factor</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Condition</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">±Points</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Source</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">Confidence</th>
                    <th className="text-center py-3 px-4 font-semibold text-slate-900">Evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {ruleEngine.rules.filter(r => r.type !== 'hard_stop').map(rule => (
                    <React.Fragment key={rule.id}>
                      <tr className={`border-b border-slate-100 ${
                        rule.triggered && rule.type === 'risk_increasing' ? 'bg-red-50' :
                        rule.triggered && rule.type === 'risk_reducing' ? 'bg-emerald-50' :
                        'bg-slate-50'
                      }`}>
                        <td className="py-3 px-4 font-medium text-slate-900">{rule.factor}</td>
                        <td className="py-3 px-4 text-slate-700">{rule.condition}</td>
                        <td className="py-3 px-4 text-center">
                          {rule.triggered ? (
                            <span className={`font-bold ${
                              rule.type === 'risk_increasing' ? 'text-red-600' : 'text-emerald-600'
                            }`}>
                              {rule.actualPoints !== undefined ? 
                                (rule.actualPoints > 0 ? `+${rule.actualPoints}` : rule.actualPoints) :
                                (rule.points > 0 ? `+${rule.points}` : rule.points)
                              }
                            </span>
                          ) : (
                            <span className="text-slate-500">0</span>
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
              <h3 className="text-lg font-semibold text-slate-900">AI Contextual Analysis (Bounded)</h3>
              <div className="text-sm text-slate-600">
                Confidence: <span className="font-bold text-slate-900">{aiAnalysis.confidence}%</span>
              </div>
            </div>

            {/* AI Score Breakdown */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="enterprise-card p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{ruleScore}</div>
                  <div className="text-sm text-slate-600">Rule Score</div>
                </div>
              </div>
              <div className="enterprise-card p-4">
                <div className="text-center">
                  <div className={`text-2xl font-bold ${aiDelta >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {aiDelta >= 0 ? '+' : ''}{aiDelta}
                  </div>
                  <div className="text-sm text-slate-600">AI Delta (±20 max)</div>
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

            {/* Contextual Adjustments */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900">Contextual Adjustments</h4>
              {aiAnalysis.adjustments.map((adjustment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="font-medium text-slate-900">{adjustment.factor}</span>
                  <div className="flex items-center space-x-3">
                    <span className={`font-bold ${
                      adjustment.impact.startsWith('+') ? 'text-red-600' : 
                      adjustment.impact.startsWith('-') ? 'text-emerald-600' : 'text-slate-600'
                    }`}>
                      {adjustment.impact}
                    </span>
                    <span className="text-sm text-slate-600">{adjustment.reasoning}</span>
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
                Download Full Log (JSON)
              </button>
            </div>
            
            {/* Policy Metadata */}
            <div className="enterprise-card p-4 bg-slate-50">
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div><strong>Policy Version:</strong> {policyVersion}</div>
                <div><strong>Evaluation Timestamp:</strong> {new Date(policyTimestamp).toLocaleString()}</div>
                <div><strong>Decision Precedence:</strong> Hard Stop → Disagreement → Normal</div>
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

        {activeTab === 'policy' && (
          <PolicyConfiguration
            currentPolicy={currentPolicy}
            onPolicyChange={setCurrentPolicy}
          />
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Risk assessment complete. Final score: {finalScore} ({decision.decision}) | Policy: {policyVersion}
        </div>
        <button
          onClick={() => {
            if (hasCompleted) {
              console.log('FixedHybridRiskAssessment: Execution blocked - already completed');
              return; // Prevent double execution
            }
            
            console.log('FixedHybridRiskAssessment: Starting completion');
            setHasCompleted(true);
            
            // Add delay to prevent rapid successive calls
            setTimeout(() => {
              onComplete({
                finalScore,
                ruleScore,
                aiDelta,
                decision: decision.decision,
                decisionReason: decision.reason,
                policyVersion,
                auditLog,
                ruleEngine
              });
            }, 100);
          }}
          className="enterprise-button-primary"
        >
          Continue to Monitoring
        </button>
      </div>
    </div>
  );
};

export default FixedHybridRiskAssessment;

