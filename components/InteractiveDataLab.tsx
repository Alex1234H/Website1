import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, 
  Database, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Filter, 
  Zap,
  Play,
  Pause,
  Sliders,
  ArrowRight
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
  // Continuous Morph Ratio: 0.0 (100% Dokument) bis 1.0 (100% Datenkacheln)
  const [morphRatio, setMorphRatio] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Interaktiver Simulations-Zustand
  const [modifiedId, setModifiedId] = useState<number | null>(null);
  const [selectedReq, setSelectedReq] = useState<RequirementRecord | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'cat3' | 'cat4' | 'cat5'>('all');
  const [simulatedPaperImpact, setSimulatedPaperImpact] = useState<boolean>(false);

  const animFrameRef = useRef<number | null>(null);

  // 100 Anforderungen
  const totalRequirements: RequirementRecord[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const isCustom = id > 85; // 15%
    const isConfig = id > 60 && id <= 85; // 25%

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

  // Easing function für seidenweiches Morphen
  const easeInOutCubic = (t: number) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  // Seidenweiche requestAnimationFrame Animation
  const animateMorphTo = (target: number, durationMs: number = 1100) => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsAnimating(true);
    setSimulatedPaperImpact(false);

    const startVal = morphRatio;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = easeInOutCubic(progress);
      const current = startVal + (target - startVal) * eased;

      setMorphRatio(current);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setMorphRatio(target);
        setIsAnimating(false);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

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

  // Filterung bei hoher Morph-Ratio
  const filteredRequirements = totalRequirements.filter(req => {
    if (morphRatio < 0.8) return true; // Bei Dokumentenansicht alle zeigen
    if (activeFilter === 'cat3') return req.category === 'Cat 3 (COTS)';
    if (activeFilter === 'cat4') return req.category === 'Cat 4 (Config)';
    if (activeFilter === 'cat5') return req.category === 'Cat 5 (Custom)';
    return true;
  });

  // Prozentanzeige
  const percent = Math.round(morphRatio * 100);

  return (
    <section id="interactive-lab" className="py-16 md:py-24 bg-white border-b border-[#e8eaed] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full inline-block mb-3">
            Nahtlose Morph-Animation
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#202124] tracking-tight">
            Wie aus 1 Dokument 100 Datensätze fließen
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Kein abrupter Schnitt: Beobachte den kontinuierlichen Übergang oder ziehe den Slider, um Bild für Bild zu sehen, wie sich starre Tabellenzeilen in autonome ALM-Datenblöcke verwandeln.
          </p>
        </div>

        {/* Master Morphing Scrubber & Controller */}
        <div className="max-w-2xl mx-auto mb-8 bg-[#f8f9fa] border border-[#dadce0] p-4 rounded-2xl shadow-google">
          
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <button
              onClick={() => animateMorphTo(0)}
              className={`flex items-center space-x-1.5 transition-colors ${
                morphRatio < 0.2 ? 'text-[#d93025] font-bold' : 'text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>1 Dokument (0%)</span>
            </button>

            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white border border-[#dadce0] text-[#1a73e8]">
              {percent === 0 && 'Status: Reines Dokument'}
              {percent > 0 && percent < 100 && `Morphen: ${percent}% entkoppelt`}
              {percent === 100 && 'Status: 100 Autonome Datensätze'}
            </span>

            <button
              onClick={() => animateMorphTo(1)}
              className={`flex items-center space-x-1.5 transition-colors ${
                morphRatio > 0.8 ? 'text-[#1a73e8] font-bold' : 'text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>100 Datensätze (100%)</span>
            </button>
          </div>

          {/* Continuous Interactive Slider */}
          <div className="flex items-center space-x-3 my-2">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={morphRatio}
              onChange={(e) => {
                if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
                setMorphRatio(parseFloat(e.target.value));
              }}
              className="w-full h-2 bg-[#e8eaed] rounded-lg appearance-none cursor-pointer accent-[#1a73e8]"
            />
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-[#f1f3f4] text-xs">
            <span className="text-[#80868b] text-[11px]">
              Tipp: Nutze den Regler zum manuellen Morphen
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => animateMorphTo(morphRatio > 0.5 ? 0 : 1)}
                disabled={isAnimating}
                className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-sm transition-all flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{morphRatio > 0.5 ? 'Sanft zurückmorphen' : 'Sanft vorwärtsmorphen'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* ================= THE SEAMLESS MORPHING STAGE ================= */}
        <div className="bg-[#f8f9fa] rounded-3xl border border-[#dadce0] shadow-google p-6 sm:p-8 relative min-h-[540px] transition-all">
          
          {/* Header Info Banner that interpolates */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#dadce0] gap-3 mb-6">
            <div className="flex items-center space-x-2">
              <span 
                className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: morphRatio > 0.7 ? '#1e8e3e' : morphRatio > 0.3 ? '#f9ab00' : '#d93025'
                }}
              />
              <h3 className="text-sm sm:text-base font-bold text-[#202124]">
                {morphRatio < 0.3 && 'Eingesperrt in 1 Dokument: Textzeilen teilen sich ein Dokumenten-Schicksal'}
                {morphRatio >= 0.3 && morphRatio <= 0.7 && 'Zeilen lösen sich stufenlos aus der Hülle und werden zu Kacheln...'}
                {morphRatio > 0.7 && 'Entkoppelt im ALM: Jede Anforderung hat einen eigenen Lebenszyklus'}
              </h3>
            </div>

            {/* In Grid Mode: Filter Pills */}
            {morphRatio > 0.7 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs animate-fadeIn">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    activeFilter === 'all' ? 'bg-[#202124] text-white' : 'bg-white text-[#5f6368] border border-[#dadce0]'
                  }`}
                >
                  Alle (100)
                </button>
                <button
                  onClick={() => setActiveFilter('cat3')}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    activeFilter === 'cat3' ? 'bg-[#1a73e8] text-white' : 'bg-white text-[#1a73e8] border border-[#1a73e8]/30'
                  }`}
                >
                  Cat 3 (60)
                </button>
                <button
                  onClick={() => setActiveFilter('cat4')}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    activeFilter === 'cat4' ? 'bg-[#f9ab00] text-white' : 'bg-white text-[#b06000] border border-[#f9ab00]/30'
                  }`}
                >
                  Cat 4 (25)
                </button>
                <button
                  onClick={() => setActiveFilter('cat5')}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    activeFilter === 'cat5' ? 'bg-[#d93025] text-white' : 'bg-white text-[#d93025] border border-[#d93025]/30'
                  }`}
                >
                  Cat 5 (15)
                </button>
              </div>
            )}
          </div>

          {/* Morphing Document Envelope */}
          <div 
            style={{
              maxWidth: `${600 + morphRatio * 440}px`,
              margin: '0 auto',
              transition: 'max-width 300ms ease-out'
            }}
            className="bg-white rounded-2xl border border-[#dadce0] p-4 sm:p-6 shadow-sm transition-all"
          >
            {/* Header that fades out as it morphs into data */}
            <div 
              style={{
                opacity: Math.max(0, 1 - morphRatio * 1.5),
                height: `${Math.max(0, (1 - morphRatio) * 44)}px`,
                overflow: 'hidden',
                transition: 'opacity 200ms ease-out'
              }}
              className="flex items-center justify-between pb-3 border-b border-[#f1f3f4] mb-3 text-xs"
            >
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-[#d93025]" />
                <span className="font-bold text-[#202124]">URS_Spezifikation_Gesamtsystem.docx</span>
              </div>
              <span className="text-[10px] font-mono text-[#d93025] font-bold bg-[#fce8e6] px-2 py-0.5 rounded">
                85 Seiten • Gebunden
              </span>
            </div>

            {/* THE UNIFIED CONTINUOUS ELEMENT CONTAINER */}
            <div 
              style={{
                display: 'grid',
                // Interpoliert fließend zwischen 1 Spalte (Zeilen) und 10/20 Spalten (Kacheln)
                gridTemplateColumns: morphRatio < 0.35 
                  ? 'repeat(1, minmax(0, 1fr))' 
                  : morphRatio < 0.7 
                    ? 'repeat(5, minmax(0, 1fr))' 
                    : 'repeat(10, minmax(0, 1fr))',
                gap: `${4 + morphRatio * 3}px`,
                maxHeight: morphRatio < 0.4 ? '260px' : '220px',
                overflowY: 'auto',
                transition: 'all 400ms ease-out'
              }}
              className="p-1"
            >
              {filteredRequirements.map((req) => {
                const isReq42 = req.id === 42;
                const isModified = isReq42 && modifiedId === 42;
                const isSelected = selectedReq?.id === req.id;

                // Stufenlose Farb- und Layout-Interpolation
                return (
                  <button
                    key={req.id}
                    onClick={() => {
                      if (morphRatio > 0.4) setSelectedReq(req);
                    }}
                    style={{
                      height: `${32 + morphRatio * 6}px`,
                      borderRadius: `${6 + morphRatio * 4}px`,
                      transition: 'all 300ms ease-out'
                    }}
                    className={`text-[10px] font-mono font-bold flex items-center border transition-all ${
                      morphRatio < 0.35
                        ? isReq42 && simulatedPaperImpact
                          ? 'bg-[#fce8e6] border-[#d93025] text-[#c5221f] px-3 justify-between'
                          : 'bg-[#f8f9fa] border-[#e8eaed] text-[#5f6368] px-3 justify-between hover:bg-white'
                        : isModified
                          ? 'bg-[#e6f4ea] border-[#1e8e3e] text-[#137333] ring-2 ring-[#1e8e3e] scale-105 z-10 justify-center'
                          : isSelected
                            ? 'bg-[#e8f0fe] border-[#1a73e8] text-[#1a73e8] ring-2 ring-[#1a73e8] justify-center'
                            : req.category === 'Cat 5 (Custom)'
                              ? 'bg-[#fce8e6]/80 border-[#d93025]/40 text-[#c5221f] justify-center hover:border-[#d93025]'
                              : req.category === 'Cat 4 (Config)'
                                ? 'bg-[#fef7e0]/80 border-[#f9ab00]/40 text-[#b06000] justify-center hover:border-[#f9ab00]'
                                : 'bg-[#f8f9fa] border-[#dadce0] text-[#5f6368] justify-center hover:border-[#1a73e8] hover:text-[#1a73e8]'
                    }`}
                  >
                    {/* Im Zeilenmodus (Document) */}
                    {morphRatio < 0.35 ? (
                      <>
                        <div className="flex items-center space-x-2 truncate">
                          <span className="text-[#202124]">{req.code}</span>
                          <span className="truncate max-w-[280px] font-sans text-xs">{req.title}</span>
                        </div>
                        <span className="text-[10px] text-[#80868b] flex-shrink-0">
                          {isReq42 && simulatedPaperImpact ? '⚠️ Änderung blockiert alle!' : 'Fest im Dokument'}
                        </span>
                      </>
                    ) : (
                      /* Im Kachelmodus (Data Nodes) */
                      <span>{String(req.id).padStart(3, '0')}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Paper-Mode Simulation Button (only when near 0) */}
            {morphRatio < 0.25 && (
              <div className="mt-4 pt-3 border-t border-[#f1f3f4] text-center animate-fadeIn">
                {!simulatedPaperImpact ? (
                  <button
                    onClick={handleSimulatePaperChange}
                    className="bg-[#fce8e6] hover:bg-[#fad2cf] text-[#d93025] text-xs font-medium px-4 py-2 rounded-full border border-[#fce8e6] transition-all inline-flex items-center space-x-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Szenario im Dokument: Anforderung #042 ändern</span>
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-[#fce8e6] text-xs text-[#c5221f] text-left space-y-1">
                    <div className="font-bold flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Der Dokumenten-Lockdown:</span>
                    </div>
                    <div>Alle 100 Anforderungen in diesem Dokument müssen wegen REQ-042 erneut durch Review und Zirkulation. 4–6 Wochen Verzögerung!</div>
                  </div>
                )}
              </div>
            )}

            {/* Data-Mode Inspector & Change Button (only when near 1) */}
            {morphRatio > 0.75 && (
              <div className="mt-4 pt-3 border-t border-[#f1f3f4] animate-fadeIn">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
                  <div className="text-xs text-[#5f6368]">
                    {selectedReq ? (
                      <span>Inspektion: <strong>{selectedReq.code}</strong> — {selectedReq.title}</span>
                    ) : (
                      <span>Klicke auf eine Kachel (z. B. <strong>042</strong>), um den autonomen Datensatz zu prüfen.</span>
                    )}
                  </div>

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

                {selectedReq && (
                  <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4] grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div>GAMP: <strong>{selectedReq.category}</strong></div>
                    <div>Risiko: <strong>{selectedReq.risk}</strong></div>
                    <div>Testnachweis: <strong>{selectedReq.testCoverage}</strong></div>
                    <div>Status: <strong className="text-[#137333]">{selectedReq.id === 42 && modifiedId === 42 ? 'v2.0 (Isoliert)' : selectedReq.status}</strong></div>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Bottom Educational Callout */}
          <div className="mt-6 pt-4 border-t border-[#dadce0] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#5f6368] gap-2">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#1e8e3e] flex-shrink-0" />
              <span>
                <strong>Erkenntnis nach GAMP® 5 2nd Edition:</strong> Wenn Dokumente in autonome Datensätze zerlegt werden, wird Validierung modular, agil und audit-sicher.
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#1a73e8] font-bold">
              Delta-Release: Nur geänderte Entitäten testen
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
