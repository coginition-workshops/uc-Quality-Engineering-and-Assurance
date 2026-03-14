'use client';

import { useEffect, useState } from 'react';
import type { RiskAssessment } from '@/types';
import { getRiskColor, formatDateTime } from '@/lib/utils';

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

  if (loading) return <div className="p-6 text-gray-500">Loading risk assessments...</div>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">AI Risk Assessment Engine</h2>

      <div className="flex gap-6">
        <div className="w-72 shrink-0 space-y-3">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Assessments</p>
          {assessments.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedAssessment(a)}
              className={`w-full text-left rounded-lg border p-3 transition-colors ${
                selectedAssessment?.id === a.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">{a.policyId}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${getRiskColor(a.overallScore)}`}>
                  {a.overallScore}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1 capitalize">Risk: {a.riskLevel.replace(/_/g, ' ')}</div>
              <div className="text-xs text-gray-400 mt-0.5">Model: {a.modelVersion}</div>
            </button>
          ))}

          <button className="w-full bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors mt-4">
            Run New Assessment
          </button>
        </div>

        {selectedAssessment && (
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Assessment: {selectedAssessment.id}</h3>
                  <p className="text-sm text-gray-500">Policy: {selectedAssessment.policyId}</p>
                </div>
                <div className="text-right">
                  <div className={`inline-block px-4 py-2 rounded-lg text-2xl font-bold ${getRiskColor(selectedAssessment.overallScore)}`}>
                    {selectedAssessment.overallScore}
                  </div>
                  <p className="text-xs text-gray-500 mt-1 capitalize">{selectedAssessment.riskLevel.replace(/_/g, ' ')} Risk</p>
                </div>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700">AI Recommendation</p>
                <p className="text-sm text-gray-600 mt-1">{selectedAssessment.recommendation}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Confidence: {(selectedAssessment.confidence * 100).toFixed(1)}% | Assessed: {formatDateTime(selectedAssessment.assessedAt)}
                </p>
              </div>

              <h4 className="font-medium text-gray-900 mb-3">Risk Factors</h4>
              <div className="space-y-3">
                {selectedAssessment.factors.map((factor, i) => (
                  <div key={i} className="border border-gray-100 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{factor.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-1.5 py-0.5 rounded ${
                          factor.impact === 'positive' ? 'bg-green-100 text-green-700' :
                          factor.impact === 'negative' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {factor.impact}
                        </span>
                        <span className={`text-sm font-bold ${getRiskColor(factor.score)}`}>{factor.score}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">{factor.description}</p>
                    <div className="mt-2 bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          factor.score >= 70 ? 'bg-red-500' : factor.score >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${factor.score}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Weight: {(factor.weight * 100).toFixed(0)}%</p>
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
