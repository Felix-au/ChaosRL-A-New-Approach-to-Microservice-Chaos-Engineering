import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, FileText, Download, Search, Clock } from 'lucide-react';
import { MarkdownRenderer } from '../markdown/MarkdownRenderer';

interface DocItem {
  id: string;
  name: string;
  path: string;
  category: string;
}

interface DocsTabProps {
  initialDocPath?: string | null;
}

const DOCS_LIST: DocItem[] = [
  // Executive & Audit Reports
  { id: 'report', name: 'REPORT.md (Main Monograph)', path: 'REPORT.md', category: 'Executive & Audit Reports' },
  { id: 'overall', name: 'OVERALL.md (Extended Monograph)', path: 'docs/OVERALL.md', category: 'Executive & Audit Reports' },
  { id: 'audit_overall', name: 'AUDIT_OVERALL.md (Audit Synthesis)', path: 'audit/AUDIT_OVERALL.md', category: 'Executive & Audit Reports' },
  { id: 'audit_rerun', name: 'rerun_disclosure.md (n=30 Rerun)', path: 'audit/rerun_disclosure.md', category: 'Executive & Audit Reports' },
  { id: 'audit_improve', name: 'IMPROVEMENT_SUGGESTIONS.md', path: 'audit/IMPROVEMENT_SUGGESTIONS.md', category: 'Executive & Audit Reports' },
  { id: 'readme', name: 'README.md (Quick Start)', path: 'README.md', category: 'Executive & Audit Reports' },

  // Research Stages
  { id: 's01', name: 'S01: Design & Hypotheses', path: 'docs/section01_design.md', category: 'Research Stages (S1–S11)' },
  { id: 's02', name: 'S02: Data & Calibration', path: 'docs/section02_data_calibration.md', category: 'Research Stages (S1–S11)' },
  { id: 's03', name: 'S03: Discrete-Time Simulator', path: 'docs/section03_simulator.md', category: 'Research Stages (S1–S11)' },
  { id: 's04', name: 'S04: Gymnasium Environment', path: 'docs/section04_environment.md', category: 'Research Stages (S1–S11)' },
  { id: 's05', name: 'S05: Non-Learned Baselines', path: 'docs/section05_baselines.md', category: 'Research Stages (S1–S11)' },
  { id: 's06', name: 'S06: Candidate Pool (C01–C12)', path: 'docs/section06_candidates.md', category: 'Research Stages (S1–S11)' },
  { id: 's07', name: 'S07: Training & Auto-Tuning', path: 'docs/section07_training.md', category: 'Research Stages (S1–S11)' },
  { id: 's08', name: 'S08: Selection & Ensembles', path: 'docs/section08_selection_ensembles.md', category: 'Research Stages (S1–S11)' },
  { id: 's09', name: 'S09: Final Evaluation', path: 'docs/section09_final_evaluation.md', category: 'Research Stages (S1–S11)' },
  { id: 's10', name: 'S10: Analysis & Limitations', path: 'docs/section10_analysis_limitations.md', category: 'Research Stages (S1–S11)' },
  { id: 's11', name: 'S11: Reproducibility', path: 'docs/section11_reproducibility.md', category: 'Research Stages (S1–S11)' },

  // Defense & Reference
  { id: 'qa', name: 'QA.md (Oral Defense Q&A)', path: 'docs/QA.md', category: 'Defense & Reference' },
  { id: 'slides', name: 'PRESENTATION_OUTLINE.md', path: 'docs/PRESENTATION_OUTLINE.md', category: 'Defense & Reference' },
  { id: 'explainer', name: 'EXPLAINER.md (Plain-Language Guide)', path: 'docs/EXPLAINER.md', category: 'Defense & Reference' },
  { id: 'facts', name: 'FACTS.md (Facts Registry)', path: 'docs/FACTS.md', category: 'Defense & Reference' },
  { id: 'glossary', name: 'GLOSSARY.md (Terminology)', path: 'docs/GLOSSARY.md', category: 'Defense & Reference' },
  { id: 'audit_index', name: 'audit/INDEX.md (Audit Directory)', path: 'audit/INDEX.md', category: 'Defense & Reference' },
];

export const DocsTab: React.FC<DocsTabProps> = ({ initialDocPath }) => {
  const [selectedDoc, setSelectedDoc] = useState<DocItem>(DOCS_LIST[0]);
  const [docContent, setDocContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (!initialDocPath) return;
    const normalized = initialDocPath.replace(/\\/g, '/');
    const matched = DOCS_LIST.find((d) => d.path === normalized);
    if (matched) {
      setSelectedDoc(matched);
    } else {
      const name = normalized.split('/').pop() || normalized;
      setSelectedDoc({
        id: `custom-${normalized}`,
        name,
        path: normalized,
        category: 'Search Result',
      });
    }
  }, [initialDocPath]);

  useEffect(() => {
    async function loadDoc() {
      try {
        setLoading(true);
        const res = await fetch(`/docs/${selectedDoc.path}`);
        if (!res.ok) throw new Error('Document not found');
        const text = await res.text();
        setDocContent(text);
      } catch (err) {
        setDocContent(
          `# Document Load Notice\n\nCould not load \`${selectedDoc.path}\` directly. Please ensure \`ui/scripts/build_data.py\` has run.`
        );
      } finally {
        setLoading(false);
      }
    }
    loadDoc();
  }, [selectedDoc]);

  const handleDownload = () => {
    const blob = new Blob([docContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedDoc.path.split('/').pop() || 'doc.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const docStats = useMemo(() => {
    const words = docContent.trim() ? docContent.trim().split(/\s+/).length : 0;
    const readMin = Math.max(1, Math.round(words / 220));
    return { words, readMin };
  }, [docContent]);

  const categories = ['Executive & Audit Reports', 'Research Stages (S1–S11)', 'Defense & Reference'];

  const filteredDocs = DOCS_LIST.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.path.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fade-in items-start">
      {/* Sidebar Document Tree */}
      <div className="gold-card p-4 space-y-4 lg:sticky lg:top-28 max-h-[82vh] overflow-y-auto">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-zinc-100 font-bold text-sm">
            <BookOpen size={16} className="text-amber-400" />
            <span>Document Repository</span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-zinc-500" size={13} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter documents..."
              className="w-full bg-[#070709] border border-amber-500/20 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="space-y-4 pt-1">
          {categories.map((cat) => {
            const catDocs = filteredDocs.filter((d) => d.category === cat);
            if (!catDocs.length) return null;

            return (
              <div key={cat} className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/80 px-2 block">
                  {cat}
                </span>
                <div className="space-y-0.5">
                  {catDocs.map((doc) => {
                    const isSelected = selectedDoc.path === doc.path;
                    return (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDoc(doc)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left transition-all truncate ${
                          isSelected
                            ? 'bg-amber-500/15 text-amber-200 font-semibold border border-amber-500/40 shadow-sm'
                            : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                        }`}
                      >
                        <FileText size={13} className={isSelected ? 'text-amber-400 shrink-0' : 'text-zinc-500 shrink-0'} />
                        <span className="truncate">{doc.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Document Reading Pane */}
      <div className="lg:col-span-3 gold-card p-6 sm:p-8 space-y-6">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-amber-500/20">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/25">
                {selectedDoc.path}
              </span>
              {!loading && (
                <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1">
                  <Clock size={11} className="text-amber-400/80" />
                  {docStats.words.toLocaleString()} words · ~{docStats.readMin} min read
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-white">{selectedDoc.name}</h2>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#18181d] hover:bg-amber-500/15 text-amber-200 text-xs font-semibold border border-amber-500/30 transition-colors shrink-0"
          >
            <Download size={13} className="text-amber-400" />
            <span>Download MD</span>
          </button>
        </div>

        {/* Content Viewer */}
        {loading ? (
          <div className="py-20 text-center text-xs text-zinc-500 font-mono">Loading markdown document...</div>
        ) : (
          <MarkdownRenderer content={docContent} />
        )}
      </div>
    </div>
  );
};
