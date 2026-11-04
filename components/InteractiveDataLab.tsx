import React, { useState } from 'react';
import { 
  FileText, 
  Database, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Search, 
  Filter, 
  Zap,
  Sliders,
  Layers,
  Clock,
  ShieldAlert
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
  // Mode: 1 = Monolithisches 100-Anforderungen-Dokument, 2 = 100 Unabhängige Datensätze
  const [viewMode, setViewMode] = useState<'paper' | 'data'>('paper');
  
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
    // Remaining 60% are Cat 3 COTS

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
        : `Systemanforderung Funktion #${id}: Spezifikation & Datenintegrität`,
      category,
      risk,
      status: 'Qualifiziert',
      version: 'v1.0',
      testCoverage
    };
  });

  const handleTransformToData = () => {
    setViewMode('data');
    setSimulatedPaperImpact(false);
  };

  const handleSimulateChangeOnReq42 = () => {
    setModifiedId(42);
    // Find requirement 42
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

  const handleReset = () => {
    setViewMode('paper');
    setModifiedId(null);
    setSelectedReq(null);
    setActiveFilter('all');
    setSimulatedPaperImpact(false);
  };

  // Filtered requirements in data mode
  const filteredRequirements = totalRequirements.filter(req => {
    if (activeFilter === 'cat3') return req.category === 'Cat 3 (COTS)';
    if (activeFilter === 'cat4') return req.category === 'Cat 4 (Config)';
    if (activeFilter === 'cat5') return req.category === 'Cat 5 (Custom)';
    if (activeFilter === 'critical') return req.risk === 'Kritisch GxP';
    return true;
  });

  return (
    <section id="interactive-lab" className="py-16 md:py-24 bg-white border-b border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full inline-block mb-3">
            Interaktive Gamification
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#202124] tracking-tight">
            Aus 1 URS-Dokument werden 100 unabhängige Datensätze
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Erlebe den Unterschied: Was passiert, wenn in einer URS mit 100 Anforderungen <strong>genau eine einzige Anforderung (#042)</strong> geändert wird?
          </p>
        </div>

        {/* View Toggle Bar (Google Pill Switcher) */}
        <div className="max-w-md mx-auto mb-8 bg-[#f1f3f4] p-1.5 rounded-full flex items-center justify-between shadow-inner">
          <button
            onClick={() => { setViewMode('paper'); setSimulatedPaperImpact(false); }}
            className={`flex-1 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
              viewMode === 'paper' 
                ? 'bg-white text-[#d93025] shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>1 Dokument (100 Anford.)</span>
          </button>
          
          <button
            onClick={handleTransformToData}
            className={`flex-1 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
              viewMode === 'data' 
                ? 'bg-[#1a73e8] text-white shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>100 Datensätze (ALM)</span>
          </button>
        </div>

        {/* ================= STAGE CONTAINER ================= */}
        <div className="bg-[#f8f9fa] rounded-3xl border border-[#dadce0] shadow-google p-6 sm:p-8 relative">
          
          {/* ================= 1. PAPIER-DOKUMENT-MODUS ================= */}
          {viewMode === 'paper' ? (
            <div className="animate-fadeIn">
              
              {/* Document Presentation Card */}
              <div className="max-w-2xl mx-auto bg-white rounded-2xl border-2 border-dashed border-[#dadce0] p-6 sm:p-8 relative shadow-sm mb-6">
                
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-xl bg-[#fce8e6] text-[#d93025] flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#202124]">
                        URS_Gesamtsystem_v1.0.docx
                      </h3>
                      <p className="text-xs text-[#5f6368]">
                        Monolithisches Dokument • 85 Seiten • <strong>100 Anforderungen in einer einzigen Tabelle</strong>
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#fce8e6] text-[#d93025] px-2.5 py-1 rounded-full border border-[#fce8e6]">
                    Monolith
                  </span>
                </div>

                {/* Simulated Document Table Snippet */}
                <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#e8eaed] text-xs font-mono space-y-2 mb-6">
                  <div className="flex justify-between text-[#80868b] border-b border-[#e8eaed] pb-1 font-bold">
                    <span>REQ-ID</span>
                    <span>Titel</span>
                    <span>Status</span>
                  </div>
                  <div className="flex justify-between text-[#3c4043]">
                    <span>REQ-001</span>
                    <span className="truncate max-w-[200px]">System Login & Session Timeout</span>
                    <span className="text-[#137333]">Freigegeben</span>
                  </div>
                  <div className="flex justify-between text-[#3c4043]">
                    <span>REQ-002</span>
                    <span className="truncate max-w-[200px]">Rollenbasierte Berechtigung</span>
                    <span className="text-[#137333]">Freigegeben</span>
                  </div>
                  <div className={`flex justify-between p-1 rounded transition-colors ${
                    simulatedPaperImpact ? 'bg-[#fce8e6] text-[#c5221f] font-bold' : 'text-[#3c4043]'
                  }`}>
                    <span>REQ-042</span>
                    <span className="truncate max-w-[200px]">Duale elektronische Signatur</span>
                    <span>{simulatedPaperImpact ? '⚠️ ÄNDERUNG!' : 'Freigegeben'}</span>
                  </div>
                  <div className="text-center text-[#80868b] text-[11px] pt-1 italic">
                    ...weitere 97 Anforderungen fest in diesem Dokument eingeschlossen...
                  </div>
                </div>

                {/* The Paper Dilemma Simulation Trigger */}
                {!simulatedPaperImpact ? (
                  <div className="text-center">
                    <button
                      onClick={handleSimulatePaperChange}
                      className="bg-[#d93025] hover:bg-[#b31412] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-sm transition-all inline-flex items-center space-x-2"
                    >
                      <Zap className="w-4 h-4" />
                      <span>Szenario: Anforderung #042 ändern (im Dokument)</span>
                    </button>
                    <p className="text-[11px] text-[#5f6368] mt-2">
                      Klicke hier, um zu sehen, wie sich eine einzelne Textänderung auf den gesamten Ordner auswirkt.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#fce8e6] border border-[#d93025]/30 text-xs text-[#c5221f] space-y-2 animate-fadeIn">
                    <div className="font-bold flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Der Dokumenten-Albtraum: Alle 100 Anforderungen sind blockiert!</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-[#3c4043]">
                      <li>Weil die Anforderungen in <strong>einem Dokument</strong> gebunden sind, muss das gesamte 85-Seiten-Dokument auf <strong>v2.0 hochversioniert</strong> werden.</li>
                      <li>Alle <strong>100 Anforderungen</strong> müssen formal erneut durch das Review- und Umlaufverfahren geschickt werden.</li>
                      <li>Erfordert erneute Unterschriften von 12 Stakeholdern (QA, IT, Business, Validierung).</li>
                      <li><strong>Verzögerung: 4 bis 6 Wochen</strong> für die Änderung eines einzigen Satzes!</li>
                    </ul>
                  </div>
                )}

              </div>

              {/* Transform Action Banner */}
              <div className="text-center">
                <button
                  onClick={handleTransformToData}
                  className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-medium px-7 py-3 rounded-full shadow-md transition-all inline-flex items-center space-x-2 group"
                >
                  <Sparkles className="w-4 h-4 text-[#fbbc05] group-hover:rotate-12 transition-transform" />
                  <span>Jetzt transformieren: Dokument in 100 Datensätze zerlegen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            /* ================= 2. DATENSATZ-MODUS (100 KNOTEN) ================= */
            <div className="animate-fadeIn">
              
              {/* Top Controls & Filter Bar */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-[#dadce0] gap-4 mb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e8e3e] animate-pulse" />
                    <h3 className="text-base font-bold text-[#202124]">
                      100 eigenständige Anforderungen (Live ALM-Datenbank)
                    </h3>
                  </div>
                  <p className="text-xs text-[#5f6368]">
                    Jede Anforderung ist ein autonomer Datensatz mit eigenem Lebenszyklus, Risiko und Teststatus.
                  </p>
                </div>

                {/* Change Action Button */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleSimulateChangeOnReq42}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 shadow-sm ${
                      modifiedId === 42 
                        ? 'bg-[#e6f4ea] text-[#137333] border border-[#1e8e3e]' 
                        : 'bg-[#1a73e8] hover:bg-[#1557b0] text-white'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{modifiedId === 42 ? 'REQ-042 aktualisiert!' : 'Simuliere: Ändere REQ-042'}</span>
                  </button>

                  <button
                    onClick={() => { setModifiedId(null); setSelectedReq(null); }}
                    className="p-2 rounded-full text-[#5f6368] hover:bg-[#e8eaed]"
                    title="Filter zurücksetzen"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* GAMP 5 Category Filters */}
              <div className="flex flex-wrap items-center gap-1.5 mb-6 text-xs">
                <span className="text-[#5f6368] font-medium mr-2 flex items-center space-x-1">
                  <Filter className="w-3 h-3" />
                  <span>Filter nach GAMP® 5:</span>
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

              {/* The 100 Visual Data Matrix Tiles */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs text-[#5f6368] mb-2 font-mono">
                  <span>Zeige {filteredRequirements.length} von 100 Datensätzen (Klicke auf ein Tile für Detail-Inspektion)</span>
                  {modifiedId === 42 && (
                    <span className="text-[#137333] font-bold animate-pulse">
                      • REQ-042 isoliert aktualisiert! Die anderen 99 bleiben unberührt.
                    </span>
                  )}
                </div>

                {/* Responsive Tile Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-20 gap-1.5 p-3 rounded-2xl bg-white border border-[#dadce0] max-h-56 overflow-y-auto">
                  {filteredRequirements.map((req) => {
                    const isReq42 = req.id === 42;
                    const isModified = isReq42 && modifiedId === 42;
                    const isSelected = selectedReq?.id === req.id;

                    return (
                      <button
                        key={req.id}
                        onClick={() => setSelectedReq(req)}
                        title={`${req.code}: ${req.title} (${req.category})`}
                        className={`h-9 rounded-lg text-[10px] font-mono font-bold flex flex-col items-center justify-center transition-all border ${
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
              </div>

              {/* Selected / Inspected Requirement Inspector Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#dadce0] shadow-sm mb-6">
                {selectedReq ? (
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#f1f3f4] gap-2 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
                          {selectedReq.code}
                        </span>
                        <h4 className="text-sm font-bold text-[#202124]">
                          {selectedReq.title}
                        </h4>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#137333] bg-[#e6f4ea] px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                        Status: {selectedReq.id === 42 && modifiedId === 42 ? 'v2.0 (Isoliert freigegeben)' : selectedReq.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-2.5 rounded-lg bg-[#f8f9fa] border border-[#f1f3f4]">
                        <span className="text-[10px] text-[#80868b] uppercase block font-semibold">GAMP 5 Kategorie</span>
                        <span className="font-bold text-[#202124]">{selectedReq.category}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#f8f9fa] border border-[#f1f3f4]">
                        <span className="text-[10px] text-[#80868b] uppercase block font-semibold">GxP Risiko</span>
                        <span className="font-bold text-[#202124]">{selectedReq.risk}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#f8f9fa] border border-[#f1f3f4]">
                        <span className="text-[10px] text-[#80868b] uppercase block font-semibold">Testnachweis</span>
                        <span className="font-bold text-[#1a73e8]">{selectedReq.testCoverage}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#f8f9fa] border border-[#f1f3f4]">
                        <span className="text-[10px] text-[#80868b] uppercase block font-semibold">Version</span>
                        <span className="font-bold text-[#202124]">{selectedReq.id === 42 && modifiedId === 42 ? 'v2.0' : 'v1.0'}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-2 text-xs text-[#80868b]">
                    Tipp: Klicke oben auf eine Kachel (z. B. <strong>REQ-042</strong> oder <strong>REQ-095</strong>), um den autonomen Datensatz zu prüfen.
                  </div>
                )}
              </div>

              {/* The Data Value Comparison Summary */}
              <div className="p-4 rounded-2xl bg-[#e6f4ea]/60 border border-[#e6f4ea] text-xs text-[#137333] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#1e8e3e]" />
                  <div>
                    <strong>Der entscheidende Vorteil der Daten-Validierung:</strong>
                    <p className="text-[#3c4043] mt-0.5">
                      Wenn REQ-042 geändert wird, aktualisiert sich <strong>nur dieser 1 Datensatz</strong>. Die anderen 99 Anforderungen bleiben voll qualifiziert und gültig. Kein 85-Seiten-Neudruck, keine erneute Zirkulation!
                    </p>
                  </div>
                </div>
                <div className="font-mono text-xs font-bold text-[#1e8e3e] bg-white px-3 py-1.5 rounded-xl border border-[#e6f4ea] flex-shrink-0">
                  Aufwand: 0 Seiten • 1.2s Sync
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Bottom Educational Callout */}
        <div className="mt-8 text-center text-xs text-[#5f6368]">
          <span>Gemäß <strong>ISPE GAMP® 5 Second Edition</strong> & <strong>FDA CSA</strong>: Validierungsaufwand wird granular auf Einzelanforderungen gelenkt — nicht auf die Verwaltung von Dokumenten.</span>
        </div>

      </div>
    </section>
  );
};
