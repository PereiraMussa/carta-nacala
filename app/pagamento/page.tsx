'use client';

import { useState, useEffect } from 'react';
import { Anchor, WifiOff, AlertTriangle, ArrowDown, Upload, Download, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function PagamentoPage() {
  const [timeLeft, setTimeLeft] = useState(70); // 1 minute and 10 seconds (00:01:10)
  const [showModal, setShowModal] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [showWarningModal, setShowWarningModal] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    // Show instructions after 2 seconds
    const instructionsTimer = setTimeout(() => {
      setShowInstructions(true);
    }, 2000);
    return () => clearTimeout(instructionsTimer);
  }, []);

  const handleProofChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProofFile(e.target.files[0]);
    }
  };

  const handleDownloadClick = () => {
    if (!proofFile) {
      setShowWarningModal(true);
    } else {
      alert("Recibo baixado com sucesso!");
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `00:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Header / Logos */}
      <header className="w-full py-4 px-4 md:px-8 border-b border-gray-100 bg-white shadow-sm z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap justify-between items-center gap-y-6 gap-x-4">
          
          {/* Left: Wani Maiaia Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 order-1 md:order-1 flex-shrink-0 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-blue-900 rounded-full flex items-center justify-center text-yellow-400 font-bold text-xl md:text-2xl shadow-md border-2 border-white ring-2 ring-blue-900/20">
              W
            </div>
            <div className="font-black text-blue-900 leading-none text-sm md:text-base tracking-tight">
              WANI<br/>MAIAIA
            </div>
          </Link>

          {/* Center: Central Logo & Text */}
          <div className="text-center flex flex-col items-center order-3 md:order-2 w-full md:w-auto flex-grow">
            {/* Central Logo */}
            <div className="w-16 h-16 md:w-24 md:h-24 relative flex items-center justify-center mb-3 overflow-hidden rounded-full border-4 border-white shadow-lg bg-white">
               <div className="absolute top-0 w-full h-1/2 bg-blue-900"></div>
               <div className="absolute bottom-0 w-full h-1/2 bg-yellow-400"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-inner">
                     <Anchor className="text-blue-900 w-5 h-5 md:w-8 md:h-8" />
                  </div>
               </div>
            </div>
            <h2 className="font-black text-lg md:text-2xl text-slate-900 leading-tight uppercase tracking-wider">Conselho Municipal</h2>
            <h2 className="font-bold text-base md:text-xl text-slate-800 leading-tight uppercase tracking-wide">Da Cidade de Nacala</h2>
          </div>

          {/* Right: Empty space for balance or additional logo */}
          <div className="w-10 md:w-14 order-2 md:order-3 flex-shrink-0"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-12 px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-blue-900 p-8 text-center border-b-8 border-yellow-400">
              <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight mb-2">
                Imposto (Cota de contribuição 200Mts)
              </h1>
            </div>

            <div className="p-8 md:p-12">
              
              {/* Network Error Message */}
              <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-xl mb-10 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full flex-shrink-0 mt-1">
                    <WifiOff className="w-8 h-8 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-orange-800 font-bold text-xl mb-2 uppercase tracking-wide">
                      Aviso de Conexão
                    </h3>
                    <p className="text-orange-700 font-medium text-lg leading-relaxed">
                      Estamos enfrentando problemas técnicos de pagamento online automático. Pedimos nossas sinceras desculpas, só que não se preocupe...
                    </p>
                  </div>
                </div>
              </div>

              {/* Manual Payment Instructions */}
              {showInstructions ? (
                <div className="bg-white border-2 border-blue-900 rounded-2xl p-6 md:p-8 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl md:text-2xl font-black text-blue-900 mb-4 uppercase">
                    O gabinete de inscrição pensou em ti!
                  </h3>
                  <p className="text-slate-700 text-lg mb-6 leading-relaxed font-medium">
                    Pensamos em pagares manualmente os 200Mts de impostos enquanto resolvemos esse problema do sistema. Tens 1 minuto para fazeres o pagamento pelo número abaixo:
                  </p>
                  
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                        <span className="text-slate-500 font-bold uppercase text-sm">Método</span>
                        <span className="font-black text-red-600 text-lg">E-MOLA</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                        <span className="text-slate-500 font-bold uppercase text-sm">Número</span>
                        <span className="font-black text-slate-900 text-xl tracking-wider">865768733</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                        <span className="text-slate-500 font-bold uppercase text-sm">Nome do Agente</span>
                        <span className="font-bold text-slate-800 text-lg">ALBERTO MARIANO</span>
                      </div>
                      <div className="flex justify-between items-center pt-1">
                        <span className="text-slate-500 font-bold uppercase text-sm">Valor</span>
                        <span className="font-black text-green-600 text-2xl">200 Mts</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 space-y-4">
                    <label className={`w-full flex items-center justify-center gap-3 font-bold py-4 px-6 rounded-xl cursor-pointer transition-all shadow-md border-2 ${proofFile ? 'bg-green-50 border-green-500 text-green-700' : 'bg-blue-900 border-blue-900 hover:bg-blue-800 text-white'}`}>
                      {proofFile ? <CheckCircle2 className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
                      <span className="uppercase tracking-wide">{proofFile ? 'Comprovativo carregado' : 'Coloque o comprovativo do valor'}</span>
                      <input type="file" className="sr-only" accept="image/*,.pdf" onChange={handleProofChange} />
                    </label>

                    <button
                      onClick={handleDownloadClick}
                      className="w-full flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-black py-4 px-6 rounded-xl transition-all shadow-md border-2 border-yellow-400 uppercase tracking-wide"
                    >
                      <Download className="w-6 h-6" />
                      <span>Baixe aqui seu recibo de imposto</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 animate-pulse">
                  <p className="text-slate-500 font-bold text-xl">
                    A processar alternativa de pagamento...
                  </p>
                  <p className="text-slate-400 mt-2">
                    Por favor, aguarde um momento.
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center border-t-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-bold text-white mb-2">Conselho Municipal da Cidade de Nacala</p>
          <p className="text-sm">Juntos pelo desenvolvimento da nossa juventude.</p>
        </div>
      </footer>

      {/* Countdown Modal (Tapa no meio) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 md:p-10 relative shadow-2xl animate-in zoom-in-95 duration-300 border-4 border-red-500 text-center">
            
            <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <AlertTriangle className="w-12 h-12" />
            </div>
            
            <h3 className="text-3xl font-black text-red-600 uppercase tracking-tight mb-4">
              Atenção!
            </h3>
            
            <p className="text-xl font-bold text-slate-800 mb-8">
              O seu tempo para garantir a vaga está a esgotar! Conclua o processo agora.
            </p>
            
            <div className="text-5xl md:text-6xl font-black text-red-600 mb-8 font-mono tracking-wider bg-red-50 py-6 rounded-2xl border-2 border-red-200 shadow-inner">
              {formatTime(timeLeft)}
            </div>

            <div className="text-7xl mb-8 animate-bounce flex justify-center">
              👇
            </div>

            <button 
              onClick={() => setShowModal(false)}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-black py-5 rounded-xl shadow-[0_8px_0_rgba(30,58,138,1)] hover:shadow-[0_4px_0_rgba(30,58,138,1)] hover:translate-y-1 transition-all uppercase tracking-wider text-xl"
            >
              Ver Instruções
            </button>
          </div>
        </div>
      )}

      {/* Warning Modal (Missing Proof) */}
      {showWarningModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 md:p-10 relative shadow-2xl animate-in zoom-in-95 duration-300 border-4 border-orange-500 text-center">
            
            <div className="w-24 h-24 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <AlertTriangle className="w-12 h-12" />
            </div>
            
            <h3 className="text-2xl font-black text-orange-600 uppercase tracking-tight mb-4">
              Envie o comprovativo!
            </h3>
            
            <p className="text-lg font-bold text-slate-800 mb-6">
              Para baixar o recibo, precisa primeiro enviar o comprovativo de pagamento.
            </p>
            
            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-8">
              <p className="text-orange-800 font-bold mb-2 uppercase text-sm tracking-wider">Atenção</p>
              <p className="text-xl font-black text-red-600">
                O seu tempo está esgotando! Falta {formatTime(timeLeft)}
              </p>
            </div>

            <button 
              onClick={() => setShowWarningModal(false)}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-black py-4 rounded-xl shadow-[0_6px_0_rgba(30,58,138,1)] hover:shadow-[0_3px_0_rgba(30,58,138,1)] hover:translate-y-1 transition-all uppercase tracking-wider text-lg"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
