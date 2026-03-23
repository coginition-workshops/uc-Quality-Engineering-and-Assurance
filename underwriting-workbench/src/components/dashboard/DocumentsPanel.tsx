'use client';

import { useEffect, useState } from 'react';
import type { Document } from '@/types';
import { formatDateTime, formatFileSize, getStatusColor } from '@/lib/utils';

const categoryIcons: Record<string, string> = {
  application: '📄',
  endorsement: '📑',
  loss_run: '📉',
  financial: '💹',
  inspection: '🔍',
  correspondence: '✉️',
  legal: '⚖️',
};

export default function DocumentsPanel() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    async function fetchDocuments() {
      try {
        const url = categoryFilter === 'all' ? '/api/documents' : `/api/documents?category=${categoryFilter}`;
        const res = await fetch(url);
        const data = await res.json();
        setDocuments(data.data || []);
      } catch (error) {
        console.error('Failed to fetch documents:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchDocuments();
  }, [categoryFilter]);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-56 mb-4"></div>
      <div className="flex gap-2 mb-4">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-7 bg-gray-100 rounded-full w-20"></div>)}</div>
      <div className="grid grid-cols-2 gap-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-xl"></div>)}</div>
    </div>
  );

  const categories = ['all', 'application', 'endorsement', 'loss_run', 'financial', 'inspection', 'correspondence', 'legal'];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Document Management</h2>
          <p className="text-sm text-gray-500 mt-0.5">{documents.length} documents with AI-powered classification</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          Upload Document
        </button>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-150 capitalize flex items-center gap-1 ${
              categoryFilter === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat !== 'all' && <span>{categoryIcons[cat] || '📄'}</span>}
            {cat === 'all' ? 'All' : cat.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <div key={doc.id} className="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 hover:shadow-sm transition-all duration-150">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg shrink-0">
                {categoryIcons[doc.category] || '📄'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">{doc.name}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ml-2 ${getStatusColor(doc.status)}`}>
                    {doc.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 capitalize">{doc.category.replace(/_/g, ' ')}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">{formatFileSize(doc.fileSize)}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">Policy: {doc.policyId}</span>
                </div>
              </div>
            </div>

            {doc.aiClassification && (
              <div className="mt-3 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-lg p-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">🤖</span>
                    <span className="text-xs font-semibold text-indigo-700">AI: {doc.aiClassification}</span>
                  </div>
                  {doc.aiConfidence && (
                    <div className="flex items-center gap-1.5">
                      <div className="w-12 bg-indigo-200 rounded-full h-1.5">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${doc.aiConfidence * 100}%` }}></div>
                      </div>
                      <span className="text-xs font-medium text-indigo-600">{(doc.aiConfidence * 100).toFixed(0)}%</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                Uploaded by {doc.uploadedBy} on {formatDateTime(doc.uploadedAt)}
              </span>
              <div className="flex items-center gap-1">
                <button className="text-xs text-blue-600 hover:text-blue-700 px-2 py-1 rounded hover:bg-blue-50 transition-colors">View</button>
                <button className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-50 transition-colors">Download</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
