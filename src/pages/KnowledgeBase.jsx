import React, { useState } from 'react';
import { Search, Database, Sparkles, ShieldCheck, BookOpen } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { knowledgeTechniques } from '../data/mockData';

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [retrievalMode, setRetrievalMode] = useState('HYBRID');
  const [selectedTech, setSelectedTech] = useState(knowledgeTechniques[0]);

  const categories = ['All', ...new Set(knowledgeTechniques.map((t) => t.category))];

  const filtered = knowledgeTechniques.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      item.title.toLowerCase().includes(q) ||
      item.mitreId.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="page-container">
      <PageHeader
        title="Knowledge & Retrieval"
        subtitle="Indexed security techniques ranked via TF-IDF lexical scoring and ChromaDB vector similarity."
        statusLabel="5 Indexed Techniques"
        statusVariant="cyan"
      />

      <div className="panel-card">
        <div className="retrieval-bar">
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="text"
              className="form-input"
              placeholder="Search techniques or ATT&CK IDs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="retrieval-toggle-group">
            <button
              type="button"
              className={`chip-btn ${retrievalMode === 'TFIDF' ? 'active' : ''}`}
              onClick={() => setRetrievalMode('TFIDF')}
            >
              <Database size={13} /> TF-IDF
            </button>
            <button
              type="button"
              className={`chip-btn ${retrievalMode === 'CHROMA' ? 'active' : ''}`}
              onClick={() => setRetrievalMode('CHROMA')}
            >
              <Sparkles size={13} /> ChromaDB
            </button>
            <button
              type="button"
              className={`chip-btn ${retrievalMode === 'HYBRID' ? 'active' : ''}`}
              onClick={() => setRetrievalMode('HYBRID')}
            >
              Hybrid Rank
            </button>
          </div>
        </div>

        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill-filter ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="two-col-layout">
        <div className="side-stack">
          {filtered.map((tech) => (
            <div
              key={tech.id}
              className={`panel-card tech-card ${selectedTech.id === tech.id ? 'selected-card' : ''}`}
              onClick={() => setSelectedTech(tech)}
            >
              <div className="tech-card-top">
                <span className="module-code">{tech.id}</span>
                <StatusBadge label={`${tech.mitreId} • ${tech.mitreTactic}`} variant="info" dot={false} />
              </div>
              <h4 className="tech-title">{tech.title}</h4>
              <p className="tech-cat">{tech.category}</p>
              <div className="score-row">
                {(retrievalMode === 'TFIDF' || retrievalMode === 'HYBRID') && (
                  <span>TF-IDF: <strong>{tech.tfidfScore}</strong></span>
                )}
                {(retrievalMode === 'CHROMA' || retrievalMode === 'HYBRID') && (
                  <span>ChromaDB: <strong>{tech.chromaScore}</strong></span>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedTech && (
          <div className="panel-card">
            <div className="panel-header">
              <div>
                <span className="module-code">{selectedTech.id}</span>
                <h3 className="panel-title" style={{ marginTop: '0.25rem' }}>{selectedTech.title}</h3>
              </div>
              <BookOpen size={18} className="text-cyan" />
            </div>

            <div className="detail-block">
              <span className="detail-label">MITRE ATT&amp;CK</span>
              <p className="detail-text">
                <strong>{selectedTech.mitreId}</strong> — {selectedTech.mitreTactic}
              </p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Preconditions</span>
              <p className="detail-text">{selectedTech.preconditions}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Indicators</span>
              <p className="detail-text">{selectedTech.indicators}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Safe Testing Procedure</span>
              <div className="safety-pass-box">
                <ShieldCheck size={16} />
                <span>{selectedTech.safeProcedure}</span>
              </div>
            </div>

            <div className="detail-block">
              <span className="detail-label">Expected Results</span>
              <p className="detail-text">{selectedTech.expectedResults}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Detection Considerations</span>
              <p className="detail-text">{selectedTech.detectionConsiderations}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Remediation</span>
              <p className="detail-text">{selectedTech.remediation}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeBase;
