import React, { useState, useEffect } from 'react';
import { Settings, Plus, Edit, Copy, Archive, Download, Upload, Play, Save, Eye, Clock, User, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

const PolicyConfiguration = ({ currentPolicy, onPolicyChange }) => {
  const [activeTab, setActiveTab] = useState('policies');
  const [policies, setPolicies] = useState([]);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewResults, setPreviewResults] = useState(null);
  const [auditLog, setAuditLog] = useState([]);

  // Default policy template
  const defaultPolicyTemplate = {
    id: null,
    name: '',
    version: '1.0.0',
    status: 'Draft',
    effectiveDate: null,
    createdBy: 'Current User',
    createdAt: new Date().toISOString(),
    weights: {
      credit_score: { min: 0, max: 600, points: 25, enabled: true },
      debt_equity_ratio: { min: 3.0, max: 10.0, points: 15, enabled: true },
      cash_flow_volatility: { condition: 'High', points: 10, enabled: true },
      tax_compliance: { condition: 'Poor', points: 20, enabled: true },
      aml_risk_moderate: { condition: 'Moderate', points: 10, enabled: true },
      aml_risk_high: { condition: 'High', points: 20, enabled: true },
      beneficial_ownership_opaque: { condition: 'Opaque', points: 10, enabled: true },
      beneficial_ownership_verified: { condition: 'Verified', points: -5, enabled: true },
      country_fatf_greylist: { condition: 'Greylist', points: 10, enabled: true },
      country_fatf_compliant: { condition: 'Compliant', points: -5, enabled: true }
    },
    thresholds: {
      autoApprove: 40,
      manualReview: 75,
      autoReject: 100
    },
    aiSettings: {
      deltaCap: 20,
      disagreementGap: 20,
      enabled: true
    },
    hardStops: {
      sanctions: { enabled: true, description: 'OFAC/UN/EU Sanctions Lists' },
      watchlist: { enabled: false, description: 'Internal Watchlist' },
      pep: { enabled: false, description: 'Politically Exposed Persons' },
      adverse_media: { enabled: false, description: 'Severe Adverse Media' }
    }
  };

  // Initialize with sample policies
  useEffect(() => {
    const samplePolicies = [
      {
        ...defaultPolicyTemplate,
        id: 'policy_001',
        name: 'UAE SME Standard Policy',
        version: '2.2.0',
        status: 'Active',
        effectiveDate: '2025-01-15',
        description: 'Standard risk policy for UAE SME lending and corporate banking'
      },
      {
        ...defaultPolicyTemplate,
        id: 'policy_002',
        name: 'High Risk Jurisdiction Policy',
        version: '1.5.0',
        status: 'Draft',
        effectiveDate: null,
        description: 'Enhanced due diligence for high-risk jurisdictions',
        weights: {
          ...defaultPolicyTemplate.weights,
          country_fatf_greylist: { condition: 'Greylist', points: 25, enabled: true },
          aml_risk_moderate: { condition: 'Moderate', points: 15, enabled: true }
        },
        thresholds: {
          autoApprove: 30,
          manualReview: 60,
          autoReject: 100
        }
      },
      {
        ...defaultPolicyTemplate,
        id: 'policy_003',
        name: 'Conservative Lending Policy',
        version: '1.0.0',
        status: 'Archived',
        effectiveDate: '2024-06-01',
        description: 'Conservative approach for economic uncertainty periods'
      }
    ];
    setPolicies(samplePolicies);

    // Initialize audit log
    const initialAuditLog = [
      {
        id: 'audit_001',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        action: 'Policy Published',
        policyId: 'policy_001',
        policyName: 'UAE SME Standard Policy',
        version: '2.2.0',
        user: 'Sarah Ahmed (Risk Manager)',
        changes: 'Updated credit score threshold from 550 to 600, increased AML moderate risk points',
        type: 'publish'
      },
      {
        id: 'audit_002',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        action: 'Policy Created',
        policyId: 'policy_002',
        policyName: 'High Risk Jurisdiction Policy',
        version: '1.5.0',
        user: 'Ahmed Hassan (Compliance Officer)',
        changes: 'New policy created for enhanced due diligence requirements',
        type: 'create'
      }
    ];
    setAuditLog(initialAuditLog);
  }, []);

  const createNewPolicy = () => {
    const newPolicy = {
      ...defaultPolicyTemplate,
      id: `policy_${Date.now()}`,
      name: 'New Risk Policy',
      createdAt: new Date().toISOString()
    };
    setEditingPolicy(newPolicy);
    setShowCreateModal(true);
  };

  const savePolicy = (policy) => {
    const updatedPolicies = [...policies];
    const existingIndex = updatedPolicies.findIndex(p => p.id === policy.id);
    
    if (existingIndex >= 0) {
      updatedPolicies[existingIndex] = policy;
    } else {
      updatedPolicies.push(policy);
    }
    
    setPolicies(updatedPolicies);
    
    // Add to audit log
    const auditEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: existingIndex >= 0 ? 'Policy Updated' : 'Policy Created',
      policyId: policy.id,
      policyName: policy.name,
      version: policy.version,
      user: 'Current User (Compliance Officer)',
      changes: 'Policy configuration updated',
      type: existingIndex >= 0 ? 'update' : 'create'
    };
    setAuditLog([auditEntry, ...auditLog]);
    
    setShowCreateModal(false);
    setEditingPolicy(null);
  };

  const publishPolicy = (policyId) => {
    const updatedPolicies = policies.map(p => {
      if (p.id === policyId) {
        return {
          ...p,
          status: 'Active',
          effectiveDate: new Date().toISOString().split('T')[0],
          version: incrementVersion(p.version)
        };
      }
      // Deactivate other active policies
      if (p.status === 'Active') {
        return { ...p, status: 'Archived' };
      }
      return p;
    });
    
    setPolicies(updatedPolicies);
    
    const policy = updatedPolicies.find(p => p.id === policyId);
    if (onPolicyChange) {
      onPolicyChange(policy);
    }
    
    // Add to audit log
    const auditEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'Policy Published',
      policyId: policyId,
      policyName: policy.name,
      version: policy.version,
      user: 'Current User (Compliance Officer)',
      changes: 'Policy activated and made effective',
      type: 'publish'
    };
    setAuditLog([auditEntry, ...auditLog]);
  };

  const incrementVersion = (version) => {
    const parts = version.split('.');
    parts[1] = (parseInt(parts[1]) + 1).toString();
    return parts.join('.');
  };

  const clonePolicy = (policy) => {
    const clonedPolicy = {
      ...policy,
      id: `policy_${Date.now()}`,
      name: `${policy.name} (Copy)`,
      version: '1.0.0',
      status: 'Draft',
      effectiveDate: null,
      createdAt: new Date().toISOString()
    };
    setEditingPolicy(clonedPolicy);
    setShowCreateModal(true);
  };

  const runPreview = (policy) => {
    // Simulate preview results
    const mockResults = {
      totalCases: 150,
      beforeDistribution: { approve: 45, review: 78, reject: 27 },
      afterDistribution: { approve: 38, review: 85, reject: 27 },
      impactAnalysis: {
        approveChange: -7,
        reviewChange: +7,
        rejectChange: 0,
        riskReduction: '12%'
      }
    };
    setPreviewResults(mockResults);
    setShowPreview(true);
  };

  const PolicyEditor = ({ policy, onSave, onCancel }) => {
    const [editedPolicy, setEditedPolicy] = useState(policy);

    const updateWeight = (ruleId, field, value) => {
      setEditedPolicy(prev => ({
        ...prev,
        weights: {
          ...prev.weights,
          [ruleId]: {
            ...prev.weights[ruleId],
            [field]: value
          }
        }
      }));
    };

    const updateThreshold = (field, value) => {
      setEditedPolicy(prev => ({
        ...prev,
        thresholds: {
          ...prev.thresholds,
          [field]: parseInt(value)
        }
      }));
    };

    const updateHardStop = (stopId, enabled) => {
      setEditedPolicy(prev => ({
        ...prev,
        hardStops: {
          ...prev.hardStops,
          [stopId]: {
            ...prev.hardStops[stopId],
            enabled
          }
        }
      }));
    };

    return (
      <div className="space-y-6">
        {/* Policy Basic Info */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Policy Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Policy Name</label>
              <input
                type="text"
                value={editedPolicy.name}
                onChange={(e) => setEditedPolicy(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
              <input
                type="text"
                value={editedPolicy.description || ''}
                onChange={(e) => setEditedPolicy(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Risk Factor Weights */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Risk Factor Weights</h3>
          <div className="space-y-4">
            {Object.entries(editedPolicy.weights).map(([ruleId, rule]) => (
              <div key={ruleId} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-slate-900 capitalize">
                    {ruleId.replace(/_/g, ' ')}
                  </div>
                  <div className="text-sm text-slate-600">
                    {rule.condition ? `Condition: ${rule.condition}` : `Threshold: ${rule.min || rule.max}`}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Points:</span>
                    <input
                      type="number"
                      value={rule.points}
                      onChange={(e) => updateWeight(ruleId, 'points', parseInt(e.target.value))}
                      className="w-16 px-2 py-1 border border-slate-300 rounded text-center"
                      min="-50"
                      max="50"
                    />
                  </div>
                  <input
                    type="range"
                    value={rule.points}
                    onChange={(e) => updateWeight(ruleId, 'points', parseInt(e.target.value))}
                    min="-50"
                    max="50"
                    className="w-24"
                  />
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rule.enabled}
                      onChange={(e) => updateWeight(ruleId, 'enabled', e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm text-slate-600">Enabled</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision Thresholds */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Decision Thresholds</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Auto Approve (≤)</label>
              <input
                type="number"
                value={editedPolicy.thresholds.autoApprove}
                onChange={(e) => updateThreshold('autoApprove', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Manual Review (≤)</label>
              <input
                type="number"
                value={editedPolicy.thresholds.manualReview}
                onChange={(e) => updateThreshold('manualReview', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Auto Reject (&gt;)</label>
              <input
                type="number"
                value={editedPolicy.thresholds.autoReject}
                onChange={(e) => updateThreshold('autoReject', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </div>

        {/* AI Settings */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">AI Configuration</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">AI Delta Cap (±)</label>
              <input
                type="number"
                value={editedPolicy.aiSettings.deltaCap}
                onChange={(e) => setEditedPolicy(prev => ({
                  ...prev,
                  aiSettings: { ...prev.aiSettings, deltaCap: parseInt(e.target.value) }
                }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                min="0"
                max="50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Disagreement Gap</label>
              <input
                type="number"
                value={editedPolicy.aiSettings.disagreementGap}
                onChange={(e) => setEditedPolicy(prev => ({
                  ...prev,
                  aiSettings: { ...prev.aiSettings, disagreementGap: parseInt(e.target.value) }
                }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                min="0"
                max="50"
              />
            </div>
            <div className="flex items-center">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={editedPolicy.aiSettings.enabled}
                  onChange={(e) => setEditedPolicy(prev => ({
                    ...prev,
                    aiSettings: { ...prev.aiSettings, enabled: e.target.checked }
                  }))}
                  className="mr-2"
                />
                <span className="text-sm font-medium text-slate-700">Enable AI Overlay</span>
              </label>
            </div>
          </div>
        </div>

        {/* Hard Stops */}
        <div className="enterprise-card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Hard Stops</h3>
          <div className="space-y-3">
            {Object.entries(editedPolicy.hardStops).map(([stopId, stop]) => (
              <div key={stopId} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <div className="font-medium text-slate-900 capitalize">
                    {stopId.replace(/_/g, ' ')}
                  </div>
                  <div className="text-sm text-slate-600">{stop.description}</div>
                </div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={stop.enabled}
                    onChange={(e) => updateHardStop(stopId, e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-slate-600">Enabled</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => onCancel()}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              // Simulate preview results for the edited policy
              const mockResults = {
                totalCases: 150,
                beforeDistribution: { approve: 45, review: 78, reject: 27 },
                afterDistribution: { approve: 38, review: 85, reject: 27 },
                impactAnalysis: {
                  approveChange: -7,
                  reviewChange: +7,
                  rejectChange: 0,
                  riskReduction: '12%'
                }
              };
              setPreviewResults(mockResults);
              setShowPreview(true);
            }}
            className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200"
          >
            <Eye className="w-4 h-4 mr-2 inline" />
            Preview Impact
          </button>
          <button
            type="button"
            onClick={() => onSave(editedPolicy)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="w-4 h-4 mr-2 inline" />
            Save Policy
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="enterprise-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Policy Configuration</h2>
            <p className="text-slate-600">
              Create and manage risk assessment policies for compliance and regulatory requirements
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={createNewPolicy}
              className="enterprise-button-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Policy
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border p-2 flex space-x-2">
        <button
          onClick={() => setActiveTab('policies')}
          className={`flex-1 nav-button ${activeTab === 'policies' ? 'nav-button-active bg-blue-600' : 'nav-button-inactive'}`}
        >
          <Settings className="w-4 h-4 mr-2" />
          Policies
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`flex-1 nav-button ${activeTab === 'audit' ? 'nav-button-active bg-emerald-600' : 'nav-button-inactive'}`}
        >
          <Clock className="w-4 h-4 mr-2" />
          Audit Log
        </button>
      </div>

      {/* Tab Content */}
      <div className="enterprise-card p-6">
        {activeTab === 'policies' && (
          <div className="space-y-6">
            {/* Policies List */}
            <div className="space-y-4">
              {policies.map(policy => (
                <div key={policy.id} className={`p-4 rounded-lg border-2 ${
                  policy.status === 'Active' ? 'border-emerald-300 bg-emerald-50' :
                  policy.status === 'Draft' ? 'border-blue-300 bg-blue-50' :
                  'border-slate-300 bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-slate-900">{policy.name}</h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          policy.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                          policy.status === 'Draft' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-800'
                        }`}>
                          {policy.status}
                        </span>
                        <span className="text-sm text-slate-600">v{policy.version}</span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{policy.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                        <span>Created: {new Date(policy.createdAt).toLocaleDateString()}</span>
                        {policy.effectiveDate && (
                          <span>Effective: {new Date(policy.effectiveDate).toLocaleDateString()}</span>
                        )}
                        <span>By: {policy.createdBy}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingPolicy(policy);
                          setShowCreateModal(true);
                        }}
                        className="enterprise-button-secondary text-sm"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => clonePolicy(policy)}
                        className="enterprise-button-secondary text-sm"
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Clone
                      </button>
                      {policy.status === 'Draft' && (
                        <button
                          onClick={() => publishPolicy(policy.id)}
                          className="enterprise-button-primary text-sm"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => runPreview(policy)}
                        className="enterprise-button-secondary text-sm"
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Preview
                      </button>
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
              <h3 className="text-lg font-semibold text-slate-900">Policy Audit Log</h3>
              <button className="enterprise-button-secondary text-sm">
                <Download className="w-4 h-4 mr-2" />
                Export Log
              </button>
            </div>
            <div className="space-y-3">
              {auditLog.map(entry => (
                <div key={entry.id} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-slate-200">
                  <div className="flex-shrink-0">
                    {entry.type === 'create' && <Plus className="w-5 h-5 text-blue-600" />}
                    {entry.type === 'update' && <Edit className="w-5 h-5 text-amber-600" />}
                    {entry.type === 'publish' && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                    {entry.type === 'archive' && <Archive className="w-5 h-5 text-slate-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-slate-900">{entry.action}</div>
                      <div className="text-xs text-slate-500">{new Date(entry.timestamp).toLocaleString()}</div>
                    </div>
                    <div className="text-sm text-slate-600 mt-1">
                      Policy: {entry.policyName} (v{entry.version})
                    </div>
                    <div className="text-sm text-slate-600">{entry.changes}</div>
                    <div className="text-xs text-slate-500 mt-2">By: {entry.user}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Policy Modal */}
      {showCreateModal && editingPolicy && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => {
            setShowCreateModal(false);
            setEditingPolicy(null);
          }}
        >
          <div 
            className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                {editingPolicy.id && policies.find(p => p.id === editingPolicy.id) ? 'Edit Policy' : 'Create New Policy'}
              </h2>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setEditingPolicy(null);
                }}
                className="text-slate-400 hover:text-slate-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <PolicyEditor
                policy={editingPolicy}
                onSave={(policy) => {
                  console.log('Saving policy:', policy);
                  savePolicy(policy);
                }}
                onCancel={() => {
                  console.log('Cancelling policy edit');
                  setShowCreateModal(false);
                  setEditingPolicy(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Preview Results Modal */}
      {showPreview && previewResults && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">Policy Impact Preview</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="enterprise-card p-4">
                  <h3 className="font-semibold text-slate-900 mb-3">Before Policy Change</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Auto Approve:</span>
                      <span className="font-medium text-emerald-600">{previewResults.beforeDistribution.approve}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Manual Review:</span>
                      <span className="font-medium text-amber-600">{previewResults.beforeDistribution.review}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Auto Reject:</span>
                      <span className="font-medium text-red-600">{previewResults.beforeDistribution.reject}</span>
                    </div>
                  </div>
                </div>
                <div className="enterprise-card p-4">
                  <h3 className="font-semibold text-slate-900 mb-3">After Policy Change</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Auto Approve:</span>
                      <span className="font-medium text-emerald-600">{previewResults.afterDistribution.approve}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Manual Review:</span>
                      <span className="font-medium text-amber-600">{previewResults.afterDistribution.review}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Auto Reject:</span>
                      <span className="font-medium text-red-600">{previewResults.afterDistribution.reject}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="enterprise-card p-4">
                <h3 className="font-semibold text-slate-900 mb-3">Impact Analysis</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${previewResults.impactAnalysis.approveChange < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {previewResults.impactAnalysis.approveChange > 0 ? '+' : ''}{previewResults.impactAnalysis.approveChange}
                    </div>
                    <div className="text-sm text-slate-600">Approve Change</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${previewResults.impactAnalysis.reviewChange > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {previewResults.impactAnalysis.reviewChange > 0 ? '+' : ''}{previewResults.impactAnalysis.reviewChange}
                    </div>
                    <div className="text-sm text-slate-600">Review Change</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${previewResults.impactAnalysis.rejectChange > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {previewResults.impactAnalysis.rejectChange > 0 ? '+' : ''}{previewResults.impactAnalysis.rejectChange}
                    </div>
                    <div className="text-sm text-slate-600">Reject Change</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{previewResults.impactAnalysis.riskReduction}</div>
                    <div className="text-sm text-slate-600">Risk Reduction</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowPreview(false)}
                className="enterprise-button-primary"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PolicyConfiguration;

