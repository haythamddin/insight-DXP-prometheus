import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Info, Settings, BarChart3, PieChart, Calculator } from 'lucide-react';

const EnhancedRiskAssessment = ({ extractedData, validationResults, onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [whatIfMode, setWhatIfMode] = useState(false);
  const [simulatedFactors, setSimulatedFactors] = useState({});

  // CAMELS Framework Risk Factors
  const [riskFactors, setRiskFactors] = useState({
    capital: { score: 75, weight: 20, description: 'Capital Adequacy' },
    assets: { score: 68, weight: 20, description: 'Asset Quality' },
    management: { score: 82, weight: 25, description: 'Management Quality' },
    earnings: { score: 71, weight: 15, description: 'Earnings Performance' },
    liquidity: { score: 79, weight: 10, description: 'Liquidity Position' },
    sensitivity: { score: 73, weight: 10, description: 'Market Risk Sensitivity' }
  });

  // LLM and Rule-based scores
  const llmScore = 72;
  const ruleBasedScore = 68;
  const finalScore = Math.round((llmScore + ruleBasedScore) / 2);

  // Additional risk factors
  const additionalFactors = {
    jurisdictionRisk: { score: 25, label: 'Low Risk Jurisdiction', color: 'emerald' },
    ownershipComplexity: { score: 45, label: 'Moderate Complexity', color: 'amber' },
    financialIrregularities: { score: 15, label: 'Minor Irregularities', color: 'emerald' },
    complianceHistory: { score: 30, label: 'Good Compliance Record', color: 'emerald' }
  };

  const riskContributors = [
    { factor: 'Returned cheques in last 12 months', impact: 15, type: 'negative' },
    { factor: 'Strong management experience', impact: -8, type: 'positive' },
    { factor: 'Stable revenue growth', impact: -5, type: 'positive' },
    { factor: 'High debt-to-equity ratio', impact: 12, type: 'negative' },
    { factor: 'UAE-based operations', impact: -3, type: 'positive' },
    { factor: 'Limited operating history', impact: 8, type: 'negative' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Initialize simulated factors with current values
    const initialSimulated = {};
    Object.entries(riskFactors).forEach(([key, factor]) => {
      initialSimulated[key] = factor.score;
    });
    setSimulatedFactors(initialSimulated);
  }, [riskFactors]);

  const calculateWeightedScore = (factors = riskFactors) => {
    return Math.round(
      Object.entries(factors).reduce((total, [key, factor]) => {
        const score = whatIfMode ? (simulatedFactors[key] || factor.score) : factor.score;
        return total + (score * factor.weight / 100);
      }, 0)
    );
  };

  const getScoreColor = (score) => {
    if (score <= 40) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score <= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getScoreLabel = (score) => {
    if (score <= 40) return 'Low Risk';
    if (score <= 70) return 'Medium Risk';
    return 'High Risk';
  };

  const getDecisionThreshold = (score) => {
    if (score <= 49) return { decision: 'Auto Approve', color: 'emerald', icon: CheckCircle };
    if (score <= 75) return { decision: 'Manual Review', color: 'amber', icon: AlertTriangle };
    return { decision: 'Auto Reject', color: 'red', icon: AlertTriangle };
  };

  const handleFactorChange = (factor, value) => {
    setSimulatedFactors(prev => ({
      ...prev,
      [factor]: parseInt(value)
    }));
  };

  const resetSimulation = () => {
    const initialSimulated = {};
    Object.entries(riskFactors).forEach(([key, factor]) => {
      initialSimulated[key] = factor.score;
    });
    setSimulatedFactors(initialSimulated);
  };

  if (isProcessing) {
    return (
      <div className="enterprise-card p-8">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Calculating Risk Assessment</h3>
          <p className="text-slate-600 mb-4">
            Analyzing data using hybrid LLM and rule-based scoring models...
          </p>
          <div className="space-y-2 text-sm text-slate-500">
            <div>✓ CAMELS framework analysis</div>
            <div>✓ Basel III compliance check</div>
            <div>✓ Regulatory risk assessment</div>
            <div className="animate-pulse">⏳ Generating final risk score...</div>
          </div>
        </div>
      </div>
    );
  }

  const currentScore = whatIfMode ? calculateWeightedScore() : finalScore;
  const threshold = getDecisionThreshold(currentScore);

  return (
    <div className="space-y-6">
      {/* Header with Final Score */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Risk Assessment Results</h2>
            <p className="text-slate-600">
              Hybrid AI-powered risk scoring with CAMELS framework analysis
            </p>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center px-6 py-3 rounded-xl border-2 ${getScoreColor(currentScore)}`}>
              <div className="text-center">
                <div className="text-3xl font-bold">{currentScore}</div>
                <div className="text-sm font-medium">{getScoreLabel(currentScore)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decision Threshold */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <threshold.icon className={`w-8 h-8 text-${threshold.color}-600`} />
            <div>
              <div className="text-xl font-semibold text-slate-900">
                Recommended Decision: {threshold.decision}
              </div>
              <div className="text-sm text-slate-600">
                Based on risk score thresholds: 0-49 (Auto Approve) • 50-75 (Manual Review) • 76+ (Auto Reject)
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="enterprise-button-secondary text-sm"
            >
              <Info className="w-4 h-4 mr-2" />
              Explain Score
            </button>
            <button
              onClick={() => setWhatIfMode(!whatIfMode)}
              className={`nav-button ${whatIfMode ? 'nav-button-active bg-blue-600' : 'nav-button-inactive'}`}
            >
              <Calculator className="w-4 h-4 mr-2" />
              What-If Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* LLM vs Rule-based Comparison */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Hybrid Scoring Breakdown</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <div className="font-semibold text-blue-900">LLM Contextual Score</div>
                <div className="text-sm text-blue-700">AI-powered contextual analysis</div>
              </div>
              <div className="text-2xl font-bold text-blue-600">{llmScore}</div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div>
                <div className="font-semibold text-purple-900">Rule-based Score</div>
                <div className="text-sm text-purple-700">Deterministic rule engine</div>
              </div>
              <div className="text-2xl font-bold text-purple-600">{ruleBasedScore}</div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-100 rounded-lg border-2 border-slate-300">
              <div>
                <div className="font-semibold text-slate-900">Final Combined Score</div>
                <div className="text-sm text-slate-700">Weighted average result</div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{finalScore}</div>
            </div>
          </div>
        </div>

        {/* CAMELS Breakdown */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">CAMELS Framework Analysis</h3>
          <div className="space-y-3">
            {Object.entries(riskFactors).map(([key, factor]) => {
              const currentValue = whatIfMode ? (simulatedFactors[key] || factor.score) : factor.score;
              return (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-slate-700">{factor.description}</span>
                      <span className="text-xs text-slate-500">({factor.weight}%)</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{currentValue}</span>
                  </div>
                  
                  {whatIfMode ? (
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={currentValue}
                      onChange={(e) => handleFactorChange(key, e.target.value)}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                    />
                  ) : (
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentValue <= 40 ? 'bg-emerald-500' :
                          currentValue <= 70 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${currentValue}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {whatIfMode && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">Simulated Score:</span>
                <span className="text-xl font-bold text-blue-600">{calculateWeightedScore()}</span>
              </div>
              <button
                onClick={resetSimulation}
                className="mt-2 text-sm text-blue-600 hover:text-blue-700"
              >
                Reset to Original Values
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Additional Risk Factors */}
      <div className="enterprise-card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Additional Risk Factors</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(additionalFactors).map(([key, factor]) => (
            <div key={key} className="p-4 bg-slate-50 rounded-lg">
              <div className="text-sm font-medium text-slate-700 mb-2">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </div>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${factor.color}-100 text-${factor.color}-700`}>
                {factor.label}
              </div>
              <div className="mt-2 text-lg font-semibold text-slate-900">{factor.score}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Contributors (shown when explanation is toggled) */}
      {showExplanation && (
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Contributing Risk Factors</h3>
          <div className="space-y-3">
            {riskContributors.map((contributor, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {contributor.type === 'positive' ? (
                    <TrendingDown className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-red-600" />
                  )}
                  <span className="text-sm text-slate-700">{contributor.factor}</span>
                </div>
                <div className={`text-sm font-semibold ${
                  contributor.type === 'positive' ? 'text-emerald-600' : 'text-red-600'
                }`}>
                  {contributor.type === 'positive' ? '-' : '+'}{Math.abs(contributor.impact)} points
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Due Diligence Triggers */}
      <div className="enterprise-card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Enhanced Due Diligence Assessment</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold text-emerald-800">Financial Records</span>
            </div>
            <div className="text-sm text-emerald-700">No significant irregularities detected</div>
          </div>
          
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span className="font-semibold text-amber-800">Ownership Structure</span>
            </div>
            <div className="text-sm text-amber-700">Moderate complexity - review recommended</div>
          </div>
          
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold text-emerald-800">Jurisdiction Risk</span>
            </div>
            <div className="text-sm text-emerald-700">Low risk jurisdiction (UAE)</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Risk assessment complete. {threshold.decision} recommended based on score of {currentScore}.
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => window.print()}
            className="enterprise-button-secondary"
          >
            Generate Report
          </button>
          <button
            onClick={() => onComplete({
              finalScore: currentScore,
              llmScore,
              ruleBasedScore,
              camelsBreakdown: riskFactors,
              additionalFactors,
              decision: threshold.decision,
              riskContributors,
              enhancedDueDiligence: currentScore > 70
            })}
            className="enterprise-button-primary"
          >
            Complete Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedRiskAssessment;

