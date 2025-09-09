import React, { useState, useEffect, useCallback } from 'react';
import { Shield, Newspaper, UserCheck, Calendar, Search, Filter, AlertTriangle, CheckCircle } from 'lucide-react';

const OngoingMonitoring = ({ entityData, onComplete }) => {
  const [isScreening, setIsScreening] = useState(true);
  const [activeTab, setActiveTab] = useState('sanctions');
  const [filter, setFilter] = useState('');
  const [hasCompleted, setHasCompleted] = useState(false);

  // Sanctions & PEP Screening Data
  const screeningResults = {
    overallStatus: 'clear',
    lastScreened: '2025-08-25T10:30:00Z',
    nextScreening: '2025-09-24T10:30:00Z',
    matches: [] // No matches found
  };

  // Adverse Media Search Data
  const adverseMediaResults = {
    lastSearched: '2025-08-25T10:35:00Z',
    totalHits: 2,
    articles: [
      {
        id: 1,
        source: 'Global Business Times',
        date: '2024-11-15',
        title: 'Al Noor Trading Faces Supply Chain Disruption Allegations',
        snippet: '...investigation into supply chain practices at Al Noor Trading LLC has raised concerns about potential disruptions...',
        riskCategory: 'Business Risk',
        sentiment: 'Negative',
        relevance: 85
      },
      {
        id: 2,
        source: 'Dubai Financial News',
        date: '2025-02-03',
        title: 'Al Noor Trading Announces Expansion Plans',
        snippet: '...Al Noor Trading LLC today announced a strategic expansion into new markets, signaling strong growth...',
        riskCategory: 'Financial',
        sentiment: 'Positive',
        relevance: 92
      }
    ]
  };

  // Automated Re-scoring Data
  const rescoringHistory = [
    { date: '2025-08-25', score: 68, event: 'Initial Onboarding' },
    { date: '2025-05-25', score: 65, event: 'Quarterly Review' },
    { date: '2025-02-25', score: 66, event: 'Quarterly Review' },
    { date: '2024-11-25', score: 71, event: 'Adverse Media Hit' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsScreening(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const getSentimentColor = (sentiment) => {
    if (sentiment === 'Negative') return 'text-red-700 bg-red-50';
    if (sentiment === 'Positive') return 'text-emerald-700 bg-emerald-50';
    return 'text-slate-700 bg-slate-50';
  };

  if (isScreening) {
    return (
      <div className="enterprise-card p-8">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Performing Ongoing Monitoring Checks</h3>
          <p className="text-slate-600 mb-6">
            Screening against global sanctions lists, PEP databases, and adverse media sources...
          </p>
          <div className="space-y-2 text-sm text-slate-500">
            <div>✓ OFAC, UN, EU, HMT Sanctions Lists</div>
            <div>✓ Global PEP Databases</div>
            <div>✓ Adverse Media Search (10,000+ sources)</div>
            <div className="animate-pulse">⏳ Compiling results...</div>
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
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">Ongoing Monitoring & Screening</h2>
            <p className="text-slate-600">
              Automated sanctions, PEP, and adverse media checks for continuous compliance
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-emerald-600">Clear</div>
            <div className="text-sm text-slate-600">Overall Status</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border p-2 flex space-x-2">
        <button
          onClick={() => setActiveTab('sanctions')}
          className={`flex-1 nav-button ${activeTab === 'sanctions' ? 'nav-button-active bg-blue-600' : 'nav-button-inactive'}`}
        >
          <Shield className="w-4 h-4 mr-2" />
          Sanctions & PEP Screening
        </button>
        <button
          onClick={() => setActiveTab('media')}
          className={`flex-1 nav-button ${activeTab === 'media' ? 'nav-button-active bg-orange-600' : 'nav-button-inactive'}`}
        >
          <Newspaper className="w-4 h-4 mr-2" />
          Adverse Media Search
        </button>
        <button
          onClick={() => setActiveTab('rescoring')}
          className={`flex-1 nav-button ${activeTab === 'rescoring' ? 'nav-button-active bg-purple-600' : 'nav-button-inactive'}`}
        >
          <Calendar className="w-4 h-4 mr-2" />
          Automated Re-scoring
        </button>
      </div>

      {/* Tab Content */}
      <div className="enterprise-card p-6">
        {activeTab === 'sanctions' && (
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Sanctions & PEP Screening Results</h3>
            <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-xl text-center">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-emerald-900">No Matches Found</h4>
              <p className="text-emerald-700 mt-1">
                The entity and its beneficial owners are clear of all sanctions and PEP lists.
              </p>
            </div>
            <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-slate-50 rounded-lg">
                <strong>Last Screened:</strong> {new Date(screeningResults.lastScreened).toLocaleString()}
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <strong>Next Scheduled Screening:</strong> {new Date(screeningResults.nextScreening).toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Adverse Media Search Results</h3>
            <div className="mb-4 flex items-center space-x-2">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter articles..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="enterprise-input flex-1"
              />
            </div>
            <div className="space-y-4">
              {adverseMediaResults.articles
                .filter(article => article.title.toLowerCase().includes(filter.toLowerCase()))
                .map(article => (
                  <div key={article.id} className={`p-4 rounded-lg border-l-4 ${getSentimentColor(article.sentiment)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-slate-900">{article.title}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(article.sentiment)}`}>
                            {article.sentiment}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mb-2">
                          {article.source} • {article.date}
                        </div>
                        <p className="text-sm text-slate-700 italic">"{article.snippet}"</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-slate-900">{article.relevance}%</div>
                        <div className="text-xs text-slate-600">Relevance</div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'rescoring' && (
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Automated Re-scoring History</h3>
            <div className="space-y-3">
              {rescoringHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-slate-500" />
                    <div>
                      <div className="font-medium text-slate-900">{item.date}</div>
                      <div className="text-xs text-slate-600">{item.event}</div>
                    </div>
                  </div>
                  <div className="text-lg font-semibold text-slate-900">{item.score}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Ongoing monitoring setup is complete.
        </div>
        <button
          onClick={() => {
            if (hasCompleted) return; // Prevent double execution
            setHasCompleted(true);
            onComplete({ screeningResults, adverseMediaResults, rescoringHistory });
          }}
          className="enterprise-button-primary"
        >
          Finalize & Complete KYB
        </button>
      </div>
    </div>
  );
};

export default OngoingMonitoring;

