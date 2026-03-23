'use client';

import { useEffect, useState } from 'react';
import type { RiskAssessment } from '@/types';
import { getRiskColor, formatDateTime } from '@/lib/utils';

const RiskGauge = ({ score }: { score: number }) => {
  const angle = (score / 100) * 180 - 90;
  const color = score >= 80 ? '#ef4444' : score >= 60 ? '#f97316' : score >= 40 ? '#eab308' : '#22c55e';
  return (
    <div className="relative w-32 h-16 overflow-hidden">
      <svg viewBox="0 0 120 60" className="w-full h-full">
        <path d="M 10 55 A 50 50 0 0 1 110 55" fill="none" stroke="#f3f4f6" strokeWidth="8" strokeLinecap="round" />
        <path d="M 10 55 A 50 50 0 0 1 110 55" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${(score / 100) * 157} 157`} />
        <line x1="60" y1="55" x2="60" y2="15" stroke={color} strokeWidth="2" strokeLinecap="round"
          transform={`rotate(${angle}, 60, 55)`} />
        <circle cx="60" cy="55" r="4" fill={color} />
      </svg>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <span className="text-xl font-bold" style={{ color }}>{score}</span>
      </div>
    </div>
  );
};

export default function RiskAssessmentPanel() {
  const [assessments, setAssessments] = useState<RiskAssessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssessment, setSelectedAssessment] = useState<RiskAssessment | null>(null);

  useEffect(() => {
    async function fetchAssessments() {
      try {
        const res = await fetch('/api/risk-assessment');
        const data = await res.json();
        setAssessments(data.data || []);
        if (data.data?.length > 0) setSelectedAssessment(data.data[0]);
      } catch (error) {
        console.error('Failed to fetch risk assessments:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchAssessments();
  }, []);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-72 mb-4"></div>
      <div className="flex gap-6">
        <div className="w-72 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>)}
        </div>
        <div className="flex-1 h-96 bg-gray-100 rounded-xl"></div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Risk Assessment Engine</h2>
          <p className="text-sm text-gray-500 mt-0.5">ML-powered risk analysis with {assessments.length} assessments</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          Run New Assessment
        </button>
      </div>

      <div className="flex gap-6">
        <div className="w-72 shrink-0 space-y-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Assessments</p>
          {assessments.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedAssessment(a)}
              className={`w-full text-left rounded-xl border p-3.5 transition-all duration-150 ${
                selectedAssessment?.id === a.id
                  ? 'border-blue-500 bg-blue-50 shadow-sm shadow-blue-100'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">{a.policyId}</span>
                <span className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold ${getRiskColor(a.overallScore)}`}>
                  {a.overallScore}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1.5 capitalize flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  a.riskLevel === 'low' ? 'bg-green-500' : a.riskLevel === 'moderate' ? 'bg-yellow-500' :
                  a.riskLevel === 'high' ? 'bg-orange-500' : 'bg-red-500'
                }`}></span>
                {a.riskLevel.replace(/_/g, ' ')} Risk
              </div>
              <div className="text-xs text-gray-400 mt-0.5">Model: {a.modelVersion}</div>
              <div className="mt-2 bg-gray-100 rounded-full h-1">
                <div className={`h-1 rounded-full transition-all duration-500 ${
                  a.overallScore >= 70 ? 'bg-red-500' : a.overallScore >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                }`} style={{ width: `${a.overallScore}%` }}></div>
              </div>
            </button>
          ))}
        </div>

        {selectedAssessment && (
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Assessment: {selectedAssessment.id}</h3>
                  <p className="text-sm text-gray-500">Policy: {selectedAssessment.policyId}</p>
                </div>
                <div className="flex flex-col items-center">
                  <RiskGauge score={selectedAssessment.overallScore} />
                  <p className="text-xs text-gray-500 mt-1 capitalize font-medium">{selectedAssessment.riskLevel.replace(/_/g, ' ')} Risk</p>
                </div>
              </div>

              <div className="mb-5 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🤖</span>
                  <p className="text-sm font-semibold text-indigo-900">AI Recommendation</p>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedAssessment.recommendation}</p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-500">Confidence:</span>
                    <div className="flex items-center gap-1">
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${selectedAssessment.confidence * 100}%` }}></div>
                      </div>
                      <span className="text-xs font-semibold text-indigo-700">{(selectedAssessment.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">Assessed: {formatDateTime(selectedAssessment.assessedAt)}</span>
                </div>
              </div>

              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                Risk Factors
                <span className="text-xs text-gray-400 font-normal">({selectedAssessment.factors.length} factors analyzed)</span>
              </h4>
              <div className="space-y-3">
                {selectedAssessment.factors.map((factor, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">{factor.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          factor.impact === 'positive' ? 'bg-green-100 text-green-700' :
                          factor.impact === 'negative' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {factor.impact === 'positive' ? '+ Positive' : factor.impact === 'negative' ? '- Negative' : 'Neutral'}
                        </span>
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${getRiskColor(factor.score)}`}>{factor.score}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{factor.description}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-700 ${
                            factor.score >= 70 ? 'bg-red-500' : factor.score >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${factor.score}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-400 w-16 text-right">Weight: {(factor.weight * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
