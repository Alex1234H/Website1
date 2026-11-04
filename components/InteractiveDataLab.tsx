import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Database, 
  ArrowRight, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  GitCommit, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Share2, 
  Layers, 
  AlertCircle,
  HelpCircle,
  ChevronRight
} from 'lucide-react';

interface DataNode {
  id: string;
  type: 'requirement' | 'risk' | 'test' | 'code' | 'audit';
  title: string;
  system: string;
  status: string;
  summary: string;
  color: {
    bg: string;
    border: string;
    text: string;
    dot: string;
  };
  connectedTo: string[];
}

export const InteractiveDataLab: React.FC = () => {
  // Animation Stage:
  // 1 = Monolith (Großes Dokument)
  // 2 = Dissecting (Animierte Zerlegung in Blöcke)
  // 3 = Living Graph (Unabhängige Blöcke mit lebendigen Hintergrund-Verbindungen)
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [isPlayingAuto, setIsPlayingAuto] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [simulatingEvent, setSimulatingEvent] = useState<'none' | 'mutate' | 'audit' | 'pipeline'>('none');
  const [eventLog, setEventLog] = useState<string>('Bereit für Interaktion.');

  // Data nodes that emerge from the document
  const dataNodes: DataNode[] = [
    {
      id: 'req-1',
      type: 'requirement',
      title: 'URS-104: Duale e-Signatur',
      system: 'Jira / Requirements ALM',
      status: 'Freigegeben (v2.0)',
      summary: 'Duale elektronische Signatur nach 21 CFR Part 11 für Chargenfreigaben.',
      color: {
        bg: 'bg-[#e8f0fe]',
        border: 'border-[#1a73e8]',
        text: 'text-[#1a73e8]',
        dot: 'bg-[#1a73e8]'
      },
      connectedTo: ['risk-1', 'test-1']
    },
    {
      id: 'risk-1',
      type: 'risk',
      title: 'RISK-042: FMEA Patientenrisiko',
      system: 'QMS / Risk Management',
      status: 'Kritisch (Direkter GxP-Einfluss)',
      summary: 'Schweregrad: Hoch (4/5). Risikomindernde Maßnahme: Pflicht zur 2FA-Bestätigung.',
      color: {
        bg: 'bg-[#fef7e0]',
        border: 'border-[#f9ab00]',
        text: 'text-[#b06000]',
        dot: 'bg-[#f9ab00]'
      },
      connectedTo: ['test-1', 'audit-1']
    },
    {
      id: 'test-1',
      type: 'test',
      title: 'TEST-308: Automatisierter Testfall',
      system: 'Cypress / CI/CD Pipeline',
      status: 'Erfolgreich (Passed in 28ms)',
      summary: 'Automatisierte Verifikation der Signaturkryptografie und Timeout-Sperre.',
      color: {
        bg: 'bg-[#e6f4ea]',
        border: 'border-[#1e8e3e]',
        text: 'text-[#137333]',
        dot: 'bg-[#1e8e3e]'
      },
      connectedTo: ['code-1', 'audit-1']
    },
    {
      id: 'code-1',
      type: 'code',
      title: 'COMMIT: #7a8f9d GitHub Artifact',
      system: 'GitHub Enterprise GxP',
      status: 'SHA-256 verifiziert',
      summary: 'Kompilierter Docker-Container & Hash-Prüfsumme des validierten Quellcodes.',
      color: {
        bg: 'bg-[#f1f3f4]',
        border: 'border-[#5f6368]',
        text: 'text-[#3c4043]',
        dot: 'bg-[#5f6368]'
      },
      connectedTo: ['audit-1']
    },
    {
      id: 'audit-1',
      type: 'audit',
      title: 'AUDIT-992: Part 11 Audit Trail',
      system: 'Immutable Audit Log',
      status: '1-Klick Audit-Ready',
      summary: 'Unveränderliche, kryptografisch signierte Zeitstempel und Benutzeridentitäten.',
      color: {
        bg: 'bg-[#fce8e6]',
        border: 'border-[#d93025]',
        text: 'text-[#c5221f]',
        dot: 'bg-[#d93025]'
      },
      connectedTo: ['req-1']
    }
  ];

  // Auto-player timeline
  useEffect(() => {
    let timer: any;
    if (isPlayingAuto) {
      if (stage === 1) {
        timer = setTimeout(() => setStage(2), 1600);
      } else if (stage === 2) {
        timer = setTimeout(() => setStage(3), 2000);
      } else if (stage === 3) {
        setIsPlayingAuto(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlayingAuto, stage]);

  const handleStartAuto = () => {
    setStage(1);
    setIsPlayingAuto(true);
    setSimulatingEvent('none');
    setSelectedNodeId(null);
    setEventLog('Starte Animation: Dokument zerfällt in vernetzte Datenblöcke...');
  };

  const handleTriggerMutation = () => {
    setSimulatingEvent('mutate');
    setEventLog('⚡ Anforderung URS-104 geändert → Verknüpftes Risiko & automatisierter Test aktualisieren sich synchron in 1.1s!');
  };

  const handleTriggerAuditQuery = () => {
    setSimulatingEvent('audit');
    setEventLog('🔍 Auditor fragt: "Zeigen Sie mir den Nachweis für URS-104" → Kompletter Rückverfolgungspfad leuchtet synchron auf!');
  };

  const handleTriggerPipeline = () => {
    setSimulatingEvent('pipeline');
    setEventLog('🚀 CI/CD Pipeline Build #412 läuft: Automatisierte Regressionstests bestehen ohne manuelles Screenshot-Erfassen!');
  };

  const handleReset = () => {
    setStage(1);
    setIsPlayingAuto(false);
    setSelectedNodeId(null);
    setSimulatingEvent('none');
    setEventLog('Bereit für Interaktion.');
  };

  return (
    <section id="interactive-lab" className="py-16 md:py-24 bg-white border-b border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3.5 py-1 rounded-full inline-block mb-3">
            Interaktive Gamification
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#202124] tracking-tight">
            Vom Dokument zum Daten-Graphen
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Erlebe in Echtzeit, wie ein 400-Seiten-Papierordner in eigenständige, aber <strong>im Hintergrund synchron verknüpfte Datenblöcke</strong> transformiert wird.
          </p>
        </div>

        {/* Stepper / Timeline Navigation Bar */}
        <div className="max-w-3xl mx-auto mb-8 bg-[#f8f9fa] border border-[#dadce0] p-2 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-google">
          
          <div className="flex items-center space-x-1 sm:space-x-2 w-full sm:w-auto">
            <button
              onClick={() => { setStage(1); setIsPlayingAuto(false); }}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                stage === 1 
                  ? 'bg-white text-[#d93025] shadow-sm border border-[#dadce0]' 
                  : 'text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              1. Monolithisches Papier
            </button>
            <ChevronRight className="w-4 h-4 text-[#dadce0] hidden sm:block" />
            
            <button
              onClick={() => { setStage(2); setIsPlayingAuto(false); }}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                stage === 2 
                  ? 'bg-white text-[#f9ab00] shadow-sm border border-[#dadce0]' 
                  : 'text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              2. Zerlegung (Extraction)
            </button>
            <ChevronRight className="w-4 h-4 text-[#dadce0] hidden sm:block" />

            <button
              onClick={() => { setStage(3); setIsPlayingAuto(false); }}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                stage === 3 
                  ? 'bg-white text-[#1a73e8] shadow-sm border border-[#dadce0]' 
                  : 'text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              3. Lebendige Datenknoten
            </button>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleStartAuto}
              className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-medium px-4 py-2 rounded-full shadow-sm transition-all flex items-center space-x-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Animation abspielen</span>
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-full text-[#5f6368] hover:bg-[#e8eaed]"
              title="Zurücksetzen"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Interactive Stage Box */}
        <div className="bg-[#f8f9fa] rounded-3xl border border-[#dadce0] shadow-google p-6 sm:p-10 relative overflow-hidden min-h-[480px] flex flex-col justify-between">
          
          {/* ================= STUFE 1: DER PAPIER-MONOLITH ================= */}
          {stage === 1 && (
            <div className="animate-fadeIn max-w-xl mx-auto w-full my-auto text-center">
              
              <div className="bg-white rounded-2xl border-2 border-dashed border-[#dadce0] p-6 sm:p-8 shadow-sm relative text-left">
                {/* Paper Badge */}
                <div className="absolute top-4 right-4 bg-[#fce8e6] border border-[#d93025] text-[#d93025] font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Starres Dokument • 412 Seiten
                </div>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#fce8e6] text-[#d93025] flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#202124]">
                      VALIDIERUNGSPLAN_V2_FINAL_FINAL.pdf
                    </h3>
                    <p className="text-xs text-[#5f6368]">
                      Alles unzertrennbar in einem Word/PDF-Dokument festgeschrieben
                    </p>
                  </div>
                </div>

                {/* Trapped Content Blocks */}
                <div className="space-y-2.5 mb-6">
                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <span className="font-bold text-[#3c4043] block">Kapitel 3: URS-Anforderung 104</span>
                    <span className="text-[#5f6368]">Duale elektronische Signatur für GxP-Chargenfreigabe.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <span className="font-bold text-[#3c4043]">Kapitel 4: FMEA Risikoanalyse</span>
                    <span className="text-[#5f6368]">Isolierte Excel-Risikotabelle ohne Live-Verbindung zum Code.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <span className="font-bold text-[#3c4043]">Kapitel 8: Testprotokoll & 48 Screenshots</span>
                    <span className="text-[#5f6368]">Manuell eingefügte Screenshots als "Testbeweis".</span>
                  </div>
                </div>

                {/* Problem Callout */}
                <div className="p-3 rounded-xl bg-[#fce8e6]/60 border border-[#fce8e6] text-xs text-[#c5221f] flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span><strong>Das Problem:</strong> Ändert sich nur 1 Satz in der Anforderung, müssen alle 412 Seiten neu formatiert und freigezeichnet werden.</span>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={() => setStage(2)}
                  className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full shadow-sm inline-flex items-center space-x-2"
                >
                  <span>Dokument in unabhängige Datenblöcke zerlegen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STUFE 2: DIE ANIMIERTE ZERLEGUNG ================= */}
          {stage === 2 && (
            <div className="animate-fadeIn max-w-2xl mx-auto w-full my-auto text-center">
              <span className="text-xs font-mono font-bold text-[#f9ab00] bg-[#fef7e0] px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                Transformation im Gange...
              </span>

              <h3 className="text-xl font-bold text-[#202124] mb-2">
                Dokumentenstrukturen werden aufgelöst
              </h3>
              <p className="text-xs text-[#5f6368] mb-8 max-w-md mx-auto">
                Textparagraphen lösen sich aus der PDF-Hülle und werden zu eigenständigen Micro-Services und Datenobjekten im ALM.
              </p>

              {/* Exploding Fragment Cards Animation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto mb-8">
                <div className="p-4 rounded-xl bg-white border border-[#1a73e8] shadow-sm transform -translate-x-2 -translate-y-2 transition-transform duration-700 animate-pulse">
                  <div className="text-[10px] font-mono text-[#1a73e8] font-bold">URS Block</div>
                  <div className="text-xs font-semibold text-[#202124] mt-1">Anforderungs-Objekt</div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#f9ab00] shadow-sm transform translate-y-2 transition-transform duration-700 animate-pulse">
                  <div className="text-[10px] font-mono text-[#b06000] font-bold">Risk Block</div>
                  <div className="text-xs font-semibold text-[#202124] mt-1">Risikobewertung</div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#1e8e3e] shadow-sm transform translate-x-2 -translate-y-2 transition-transform duration-700 animate-pulse">
                  <div className="text-[10px] font-mono text-[#137333] font-bold">Test Block</div>
                  <div className="text-xs font-semibold text-[#202124] mt-1">Automatisierter Test</div>
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setStage(3)}
                  className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-medium px-6 py-2.5 rounded-full shadow-sm inline-flex items-center space-x-2"
                >
                  <span>Hintergrund-Verknüpfung anzeigen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STUFE 3: DER LEBENDIGE DATEN-GRAPH ================= */}
          {stage === 3 && (
            <div className="animate-fadeIn w-full">
              
              {/* Gamification Toolbar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#dadce0] gap-3 mb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e8e3e] animate-ping" />
                    <h3 className="text-sm font-bold text-[#202124]">
                      Eigenständige Blöcke • Verbunden durch unsichtbare Datenfäden
                    </h3>
                  </div>
                  <p className="text-xs text-[#5f6368]">
                    Klicke auf die Test-Aktionen unten, um zu sehen wie Daten synchron durch das System fließen:
                  </p>
                </div>

                {/* Simulation Action Triggers */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleTriggerMutation}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                      simulatingEvent === 'mutate' 
                        ? 'bg-[#e8f0fe] text-[#1a73e8] border-[#1a73e8] font-bold shadow-sm' 
                        : 'bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f1f3f4]'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-[#1a73e8]" />
                    <span>1. Anforderung ändern</span>
                  </button>

                  <button
                    onClick={handleTriggerAuditQuery}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                      simulatingEvent === 'audit' 
                        ? 'bg-[#e6f4ea] text-[#137333] border-[#1e8e3e] font-bold shadow-sm' 
                        : 'bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f1f3f4]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1e8e3e]" />
                    <span>2. FDA-Audit simulieren</span>
                  </button>

                  <button
                    onClick={handleTriggerPipeline}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                      simulatingEvent === 'pipeline' 
                        ? 'bg-[#fef7e0] text-[#b06000] border-[#f9ab00] font-bold shadow-sm' 
                        : 'bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f1f3f4]'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 text-[#f9ab00]" />
                    <span>3. CI/CD Build starten</span>
                  </button>
                </div>
              </div>

              {/* 5 Modular Independent Nodes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative mb-6">
                {dataNodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isEventActive = 
                    (simulatingEvent === 'mutate' && (node.id === 'req-1' || node.id === 'risk-1' || node.id === 'test-1')) ||
                    (simulatingEvent === 'audit') ||
                    (simulatingEvent === 'pipeline' && (node.id === 'test-1' || node.id === 'code-1'));

                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-4 rounded-2xl bg-white border-2 cursor-pointer transition-all duration-300 relative flex flex-col justify-between ${
                        isEventActive 
                          ? `${node.color.border} shadow-google-hover ring-2 ring-offset-1` 
                          : isSelected 
                            ? 'border-[#1a73e8] shadow-google' 
                            : 'border-[#dadce0] hover:border-[#bdc1c6]'
                      }`}
                    >
                      {/* Top Header */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${node.color.bg} ${node.color.text}`}>
                            {node.system.split('/')[0]}
                          </span>
                          <span className={`w-2 h-2 rounded-full ${node.color.dot} ${isEventActive ? 'animate-ping' : ''}`} />
                        </div>

                        <h4 className="text-xs font-bold text-[#202124] mb-1">
                          {simulatingEvent === 'mutate' && node.id === 'req-1' ? 'URS-104 (v2.1 Aktualisiert)' : node.title}
                        </h4>
                        
                        <p className="text-[11px] text-[#5f6368] leading-relaxed">
                          {node.summary}
                        </p>
                      </div>

                      {/* Connection status tag */}
                      <div className="mt-4 pt-2.5 border-t border-[#f1f3f4] flex items-center justify-between text-[10px] text-[#5f6368] font-mono">
                        <span>Verknüpft: {node.connectedTo.length} Entitäten</span>
                        <span className="text-[#1a73e8] font-bold">&bull; Live</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Telemetry Event Console */}
              <div className="p-4 rounded-2xl bg-white border border-[#dadce0] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-[#80868b] font-bold">Echtzeit-Telemetrie-Monitor</div>
                    <div className="text-xs font-semibold text-[#202124] mt-0.5">{eventLog}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-medium text-[#137333] bg-[#e6f4ea] px-3 py-1 rounded-full border border-[#e6f4ea]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Lebendige Rückverfolgbarkeit (Trace Matrix immer aktuell)</span>
                </div>
              </div>

            </div>
          )}

          {/* Bottom Learning Takeaway */}
          <div className="mt-6 pt-4 border-t border-[#e8eaed] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#5f6368] gap-2">
            <div>
              <strong>Kern-Erkenntnis nach GAMP® 5 2nd Edition:</strong> Ein "Dokument" ist in der modernen Validierung nur noch ein flüchtiger Report — die eigentliche Wahrheit lebt als <strong>interaktiver Daten-Graph</strong> im ALM.
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('comparison');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#1a73e8] hover:underline font-semibold flex-shrink-0 inline-flex items-center space-x-1"
            >
              <span>Detailvergleich lesen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
