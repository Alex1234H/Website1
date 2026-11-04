import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Database, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Filter, 
  Zap,
  Play,
  Layers,
  ArrowDownUp
} from 'lucide-react';

interface RequirementRecord {
  id: number;
  code: string;
  title: string;
  category: 'Cat 3 (COTS)' | 'Cat 4 (Config)' | 'Cat 5 (Custom)';
  risk: 'Niedrig' | 'Mittel' | 'Kritisch GxP';
  status: 'Qualifiziert' | 'In Prüfung' | 'Geändert';
  version: string;
  testCoverage: 'Automatisiert' | 'Vendor Audit' | 'Unscripted';
}

export const InteractiveDataLab: React.FC = () => {
  // Animation state:
  // 'doc' = Als zusammenhängendes Dokument dargestellt
  // 'morphing' = Fließender Übergang (Zeilen lösen sich und morphen in Kacheln)
  // 'grid' = Vollständig als 100 unabhängige Datenkacheln entkoppelt
  const [morphState, setMorphState] = useState<'doc' | 'morphing' | 'grid'>('doc');
  const [morphProgress, setMorphProgress] = useState<number>(0);

  // Interactive scenario state
  const [modifiedId, setModifiedId] = useState<number | null>(null);
  const [selectedReq, setSelectedReq] = useState<RequirementRecord | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'cat3' | 'cat4' | 'cat5' | 'critical'>('all');
  const [simulatedPaperImpact, setSimulatedPaperImpact] = useState<boolean>(false);

  // Generate 100 realistic requirements
  const totalRequirements: RequirementRecord[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const isCustom = id > 85; // 15% custom
    const isConfig = id > 60 && id <= 85; // 25% configured

    let category: RequirementRecord['category'] = 'Cat 3 (COTS)';
    let risk: RequirementRecord['risk'] = 'Niedrig';
    let testCoverage: RequirementRecord['testCoverage'] = 'Vendor Audit';

    if (isCustom) {
      category = 'Cat 5 (Custom)';
      risk = 'Kritisch GxP';
      testCoverage = 'Automatisiert';
    } else if (isConfig) {
      category = 'Cat 4 (Config)';
      risk = 'Mittel';
      testCoverage = 'Unscripted';
    }

    return {
      id,
      code: `REQ-${String(id).padStart(3, '0')}`,
      title: id === 42 
        ? 'Duale elektronische Signatur für Chargenfreigabe (21 CFR Part 11)'
        : `Anforderung #${id}: Datenintegrität & Audit-Sicherheit`,
      category,
      risk,
      status: 'Qualifiziert',
      version: 'v1.0',
      testCoverage
    };
  });

  // Smooth Morphing Trigger: Doc -> Grid
  const triggerMorphToGrid = () => {
    setMorphState('morphing');
    setSimulatedPaperImpact(false);
    setMorphProgress(0);

    const interval = setInterval(() => {
      setMorphProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setMorphState('grid');
          return 100;
        }
        return prev + 10;
      });
    }, 70);
  };

  // Smooth Morphing Trigger: Grid -> Doc
  const triggerMorphToDoc = () => {
    setMorphState('morphing');
    setModifiedId(null);
    setSelectedReq(null);
    setMorphProgress(100);

    const interval = setInterval(() => {
      setMorphProgress((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          setMorphState('doc');
          return 0;
        }
        return prev - 10;
      });
    }, 70);
  };

  const handleSimulateChangeOnReq42 = () => {
    setModifiedId(42);
    const req42 = totalRequirements.find(r => r.id === 42);
    if (req42) {
      setSelectedReq({
        ...req42,
        version: 'v2.0 (Geändert)',
        status: 'Geändert'
      });
    }
  };

  const handleSimulatePaperChange = () => {
    setSimulatedPaperImpact(true);
    setModifiedId(42);
  };

  // Filtered requirements
  const filteredRequirements = totalRequirements.filter(req => {
    if (activeFilter === 'cat3') return req.category === 'Cat 3 (COTS)';
    if (activeFilter === 'cat4') return req.category === 'Cat 4 (Config)';
    if (activeFilter === 'cat5') return req.category === 'Cat 5 (Custom)';
    if (activeFilter === 'critical') return req.risk === 'Kritisch GxP';
    return true;
  });

  return (
    <section id="interactive-lab" className="py-16 md:py-24 bg-white border-b border-[#e8eaed] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full inline-block mb-3">
            Fließende Morph-Animation
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#202124] tracking-tight">
            Wie aus 1 Dokument 100 Datenbausteine morphen
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Beobachte die Verwandlung: Die Textzeilen lösen sich fließend aus der starren Dokumentenhülle und formieren sich zu einem lebendigen, flexiblen Daten-Grid.
          </p>
        </div>

        {/* Morph Control Pill Bar */}
        <div className="max-w-md mx-auto mb-8 bg-[#f1f3f4] p-1.5 rounded-full flex items-center justify-between shadow-inner">
          <button
            onClick={triggerMorphToDoc}
            disabled={morphState === 'doc' || morphState === 'morphing'}
            className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-1.5 ${
              morphState === 'doc' 
                ? 'bg-white text-[#d93025] shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>1 Dokument</span>
          </button>
          
          <button
            onClick={triggerMorphToGrid}
            disabled={morphState === 'grid' || morphState === 'morphing'}
            className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-1.5 ${
              morphState === 'grid' 
                ? 'bg-[#1a73e8] text-white shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>100 Datensätze</span>
          </button>
        </div>

        {/* ================= THE MORPHING STAGE ================= */}
        <div className="bg-[#f8f9fa] rounded-3xl border border-[#dadce0] shadow-google p-6 sm:p-8 relative min-h-[520px] transition-all duration-700">
          
          {/* Top Status & Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#dadce0] gap-3 mb-6">
            <div className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${
                morphState === 'morphing' ? 'bg-[#f9ab00] animate-ping' :
                morphState === 'grid' ? 'bg-[#1e8e3e] animate-pulse' : 'bg-[#d93025]'
              }`} />
              <h3 className="text-sm sm:text-base font-bold text-[#202124]">
                {morphState === 'doc' && 'Ausgangslage: Starres 85-Seiten URS-Dokument'}
                {morphState === 'morphing' && `Morphen im Gange... ${morphProgress}% entkoppelt`}
                {morphState === 'grid' && 'Zielzustand: 100 entkoppelte, lebendige ALM-Datensätze'}
              </h3>
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
              {morphState === 'doc' ? (
                <button
                  onClick={triggerMorphToGrid}
                  className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-medium px-4 py-2 rounded-full shadow-sm transition-all flex items-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Jetzt fließend morphen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={triggerMorphToDoc}
                  disabled={morphState === 'morphing'}
                  className="border border-[#dadce0] hover:bg-white text-[#5f6368] text-xs font-medium px-4 py-2 rounded-full transition-all flex items-center space-x-1.5"
                >
                  <ArrowDownUp className="w-3.5 h-3.5" />
                  <span>Zurück ins Dokument morphen</span>
                </button>
              )}
            </div>
          </div>

          {/* ================= THE MORPHING CANVAS ================= */}
          <div className="relative py-2">
            
            {/* 1. DOCUMENT VIEW CONTAINER (Visible during 'doc' or 'morphing') */}
            <div className={`transition-all duration-700 ease-in-out ${
              morphState === 'doc' 
                ? 'opacity-100 scale-100 max-w-xl mx-auto' 
                : morphState === 'morphing'
                  ? 'opacity-80 scale-105 max-w-4xl mx-auto'
                  : 'hidden'
            }`}>
              
              {/* Document Paper Shell */}
              <div className="bg-white rounded-2xl border-2 border-dashed border-[#dadce0] p-5 sm:p-6 shadow-sm">
                
                {/* Paper Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#f1f3f4] mb-3">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-[#d93025]" />
                    <span className="text-xs font-bold text-[#202124]">URS_Spezifikation_Gesamtsystem.docx</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#d93025] font-bold bg-[#fce8e6] px-2 py-0.5 rounded">
                    100 Anforderungen gebunden
                  </span>
                </div>

                {/* Simulated Text Rows transitioning into cells */}
                <div className="space-y-1.5 max-h-64 overflow-hidden relative">
                  
                  {/* Subtle fade overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

                  {totalRequirements.slice(0, 16).map((req, idx) => {
                    const isReq42 = req.id === 42;
                    return (
                      <div
                        key={req.id}
                        style={{
                          transform: morphState === 'morphing' 
                            ? `translateX(${(idx % 2 === 0 ? 1 : -1) * (morphProgress * 0.4)}px) scale(${1 - morphProgress * 0.002})` 
                            : 'none',
                          transition: 'all 500ms ease-out'
                        }}
                        className={`p-2 rounded-lg text-xs font-mono flex items-center justify-between border transition-all ${
                          isReq42 && simulatedPaperImpact
                            ? 'bg-[#fce8e6] border-[#d93025] text-[#c5221f] font-bold'
                            : 'bg-[#f8f9fa] border-[#e8eaed] text-[#5f6368]'
                        }`}
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <span className="font-bold text-[#3c4043]">{req.code}</span>
                          <span className="truncate max-w-[280px]">{req.title}</span>
                        </div>
                        <span className="text-[10px] text-[#80868b] flex-shrink-0">
                          {isReq42 && simulatedPaperImpact ? '⚠️ Änderung blockiert alle!' : 'Zeile fest im Dokument'}
                        </span>
                      </div>
                    );
                  })}
                  
                  <div className="text-center text-[#80868b] text-[11px] py-1">
                    ...weitere 84 Anforderungen fest in der Dokumententabelle...
                  </div>
                </div>

                {/* Simulation trigger inside paper mode */}
                {morphState === 'doc' && (
                  <div className="mt-4 pt-4 border-t border-[#f1f3f4] text-center">
                    {!simulatedPaperImpact ? (
                      <button
                        onClick={handleSimulatePaperChange}
                        className="bg-[#fce8e6] hover:bg-[#fad2cf] text-[#d93025] text-xs font-medium px-4 py-2 rounded-full border border-[#fce8e6] transition-all inline-flex items-center space-x-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Szenario im Dokument: Anforderung #042 ändern</span>
                      </button>
                    ) : (
                      <div className="p-3 rounded-xl bg-[#fce8e6] text-xs text-[#c5221f] text-left space-y-1 animate-fadeIn">
                        <div className="font-bold">⚠️ Der Dokumenten-Lock:</div>
                        <div>Weil alles in <em>einem</em> Dokument steht, müssen für 1 geänderten Satz alle 85 Seiten auf v2.0 neu freigegeben werden (4–6 Wochen Verzögerung).</div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>

            {/* 2. THE MORPHED DATA GRID (Visible during 'grid') */}
            <div className={`transition-all duration-700 ease-in-out ${
              morphState === 'grid' 
                ? 'opacity-100 scale-100 block' 
                : 'hidden'
            }`}>
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-[#5f6368] font-medium mr-1 flex items-center space-x-1">
                    <Filter className="w-3 h-3" />
                    <span>Filter:</span>
                  </span>
                  
                  <button
                    onClick={() => setActiveFilter('all')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      activeFilter === 'all' 
                        ? 'bg-[#202124] text-white' 
                        : 'bg-white text-[#5f6368] border border-[#dadce0]'
                    }`}
                  >
                    Alle (100)
                  </button>

                  <button
                    onClick={() => setActiveFilter('cat3')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      activeFilter === 'cat3' 
                        ? 'bg-[#1a73e8] text-white' 
                        : 'bg-white text-[#1a73e8] border border-[#1a73e8]/30'
                    }`}
                  >
                    GAMP Cat 3 COTS (60)
                  </button>

                  <button
                    onClick={() => setActiveFilter('cat4')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      activeFilter === 'cat4' 
                        ? 'bg-[#f9ab00] text-white' 
                        : 'bg-white text-[#b06000] border border-[#f9ab00]/30'
                    }`}
                  >
                    GAMP Cat 4 Config (25)
                  </button>

                  <button
                    onClick={() => setActiveFilter('cat5')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      activeFilter === 'cat5' 
                        ? 'bg-[#d93025] text-white' 
                        : 'bg-white text-[#d93025] border border-[#d93025]/30'
                    }`}
                  >
                    GAMP Cat 5 Custom (15)
                  </button>
                </div>

                {/* Change Action Button in Grid */}
                <button
                  onClick={handleSimulateChangeOnReq42}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 shadow-sm ${
                    modifiedId === 42 
                      ? 'bg-[#e6f4ea] text-[#137333] border border-[#1e8e3e]' 
                      : 'bg-[#1a73e8] hover:bg-[#1557b0] text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{modifiedId === 42 ? 'REQ-042 isoliert aktualisiert!' : 'Simuliere: Ändere REQ-042'}</span>
                </button>
              </div>

              {/* 100 Fließend gemorphte Kacheln */}
              <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-20 gap-1.5 p-3.5 rounded-2xl bg-white border border-[#dadce0] max-h-56 overflow-y-auto mb-4">
                {filteredRequirements.map((req, i) => {
                  const isReq42 = req.id === 42;
                  const isModified = isReq42 && modifiedId === 42;
                  const isSelected = selectedReq?.id === req.id;

                  return (
                    <button
                      key={req.id}
                      onClick={() => setSelectedReq(req)}
                      style={{
                        animationDelay: `${(i % 20) * 20}ms`
                      }}
                      className={`h-9 rounded-lg text-[10px] font-mono font-bold flex flex-col items-center justify-center transition-all duration-300 transform border ${
                        isModified
                          ? 'bg-[#e6f4ea] border-[#1e8e3e] text-[#137333] ring-2 ring-[#1e8e3e] scale-110 z-10 animate-bounce'
                          : isSelected
                            ? 'bg-[#e8f0fe] border-[#1a73e8] text-[#1a73e8] ring-2 ring-[#1a73e8]'
                            : req.category === 'Cat 5 (Custom)'
                              ? 'bg-[#fce8e6]/60 border-[#d93025]/30 text-[#c5221f] hover:border-[#d93025]'
                              : req.category === 'Cat 4 (Config)'
                                ? 'bg-[#fef7e0]/60 border-[#f9ab00]/30 text-[#b06000] hover:border-[#f9ab00]'
                                : 'bg-[#f8f9fa] border-[#e8eaed] text-[#5f6368] hover:border-[#1a73e8] hover:text-[#1a73e8]'
                      }`}
                    >
                      <span>{String(req.id).padStart(3, '0')}</span>
                    </button>
                  );
                })}
              </div>

              {/* Inspector Card */}
              {selectedReq ? (
                <div className="p-4 rounded-xl bg-white border border-[#dadce0] shadow-sm mb-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#f1f3f4] mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-[#1a73e8] bg-[#e8f0fe] px-2 py-0.5 rounded">
                        {selectedReq.code}
                      </span>
                      <span className="text-xs font-bold text-[#202124]">{selectedReq.title}</span>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#137333]">
                      {selectedReq.id === 42 && modifiedId === 42 ? 'Version 2.0 (Autonom freigegeben)' : selectedReq.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div>GAMP: <strong>{selectedReq.category}</strong></div>
                    <div>Risiko: <strong>{selectedReq.risk}</strong></div>
                    <div>Testnachweis: <strong>{selectedReq.testCoverage}</strong></div>
                    <div>Version: <strong>{selectedReq.id === 42 && modifiedId === 42 ? 'v2.0' : 'v1.0'}</strong></div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-2 text-xs text-[#80868b] mb-4">
                  Klicke auf eine Kachel (z. B. <strong>042</strong>), um die Metadaten des gemorphten Datensatzes zu inspizieren.
                </div>
              )}

              {/* The Core Benefit Callout */}
              <div className="p-3.5 rounded-xl bg-[#e6f4ea]/60 border border-[#e6f4ea] text-xs text-[#137333] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#1e8e3e]" />
                  <span>
                    <strong>Der Morphing-Effekt in der Praxis:</strong> Die 100 Zeilen leben jetzt als eigenständige Objekte im ALM. Bei Änderung von REQ-042 bleibt der Rest unberührt.
                  </span>
                </div>
                <span className="font-mono text-[11px] font-bold text-[#1e8e3e] bg-white px-2.5 py-1 rounded-lg border border-[#e6f4ea] flex-shrink-0 ml-2">
                  0 Seiten Papier • 1.2s Sync
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
