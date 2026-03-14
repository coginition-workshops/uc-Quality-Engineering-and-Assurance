'use client';

import { useEffect, useState } from 'react';
import type { Document } from '@/types';
import { formatDateTime, formatFileSize, getStatusColor } from '@/lib/utils';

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

  if (loading) return <div className="p-6 text-gray-500">Loading documents...</div>;

  const categories = ['all', 'application', 'endorsement', 'loss_run', 'financial', 'inspection', 'correspondence', 'legal'];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Document Management</h2>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Upload Document
        </button>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors capitalize ${
              categoryFilter === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat === 'all' ? 'All' : cat.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <div key={doc.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">{doc.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 capitalize">{doc.category.replace(/_/g, ' ')}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">{formatFileSize(doc.fileSize)}</span>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs text-gray-500">Policy: {doc.policyId}</span>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${getStatusColor(doc.status)}`}>
                {doc.status.replace(/_/g, ' ')}
              </span>
            </div>

            {doc.aiClassification && (
              <div className="mt-3 bg-indigo-50 border border-indigo-100 rounded-md p-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-indigo-700">AI Classification: {doc.aiClassification}</span>
                  <span className="text-xs text-indigo-500">
                    {doc.aiConfidence ? `${(doc.aiConfidence * 100).toFixed(0)}% confidence` : ''}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-2 text-xs text-gray-400">
              Uploaded by {doc.uploadedBy} on {formatDateTime(doc.uploadedAt)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
