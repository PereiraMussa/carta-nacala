'use client';

import { useState, useEffect } from 'react';
import { Anchor, Upload, AlertTriangle, CheckCircle2, X, FileText, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function InscricaoPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [recentSignup, setRecentSignup] = useState<string | null>(null);
  const [showUrgencyModal, setShowUrgencyModal] = useState(false);
  
  const [biFile, setBiFile] = useState<File | null>(null);
  const [certFile, setCertFile] = useState<File | null>(null);

  const handleBiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setBiFile(e.target.files[0]);
    }
  };

  const handleCertChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertFile(e.target.files[0]);
    }
  };

  const getFileReadyText = (file: File) => {
    if (file.type.includes('pdf')) return 'PDF pronto';
    if (file.type.includes('image')) return 'Foto pronta';
    return 'Ficheiro pronto';
  };

  useEffect(() => {
    // Show modal shortly after page load
    const modalTimer = setTimeout(() => setShowUrgencyModal(true), 1500);

    // Random names for toast
    const names = [
      "Gabriel Martins", "Ana Paula", "Carlos Mendes", "Maria Silva", 
      "João Francisco", "Luciana Costa", "Pedro Henrique", "Juliana Martins",
      "Fernando Souza", "Camila Rodrigues", "José António", "Marta Oliveira"
    ];

    const toastInterval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      setRecentSignup(`${randomName} acabou de se inscrever!`);
      
      // Hide after 3 seconds
      setTimeout(() => setRecentSignup(null), 3000);
    }, 8000); // Every 8 seconds

    return () => {
      clearTimeout(modalTimer);
      clearInterval(toastInterval);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/pagamento');
    }, 2000);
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
              <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-2">
                Ficha de Inscrição
              </h1>
              <p className="text-blue-100 text-lg">
                Preencha os seus dados para garantir a sua vaga na iniciativa da Carta de Condução.
              </p>
            </div>

            <div className="p-8 md:p-12">
              {isSuccess ? (
                <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">Inscrição Recebida!</h2>
                  <p className="text-lg text-slate-600 mb-8">
                    Os seus dados foram enviados com sucesso. Entraremos em contacto brevemente.
                  </p>
                  <Link href="/">
                    <button className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl shadow-md transition-colors">
                      Voltar à Página Inicial
                    </button>
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Nome Completo */}
                  <div>
                    <label htmlFor="nome" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                      Nome Completo
                    </label>
                    <input 
                      type="text" 
                      id="nome" 
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-900 focus:ring-0 transition-colors bg-slate-50"
                      placeholder="Introduza o seu nome completo"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Idade */}
                    <div>
                      <label htmlFor="idade" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                        Idade
                      </label>
                      <input 
                        type="number" 
                        id="idade" 
                        required
                        min="18"
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-900 focus:ring-0 transition-colors bg-slate-50"
                        placeholder="Sua idade (mín. 18)"
                      />
                    </div>

                    {/* Cidade */}
                    <div>
                      <label htmlFor="cidade" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                        Cidade / Bairro
                      </label>
                      <input 
                        type="text" 
                        id="cidade" 
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-900 focus:ring-0 transition-colors bg-slate-50"
                        placeholder="Ex: Nacala, Bairro X"
                      />
                    </div>
                  </div>

                  {/* Habilitação Literária */}
                  <div>
                    <label htmlFor="habilitacao" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                      Habilitação Literária
                    </label>
                    <select 
                      id="habilitacao" 
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-900 focus:ring-0 transition-colors bg-slate-50 appearance-none"
                    >
                      <option value="" disabled>Selecione o seu nível de escolaridade</option>
                      <option value="ensino_primario">Ensino Primário</option>
                      <option value="ensino_secundario">Ensino Secundário</option>
                      <option value="ensino_medio">Ensino Médio / Técnico</option>
                      <option value="ensino_superior">Ensino Superior</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  {/* Upload BI */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                      Cópia do BI (Bilhete de Identidade)
                    </label>
                    <label htmlFor="file-upload" className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group relative">
                      {biFile ? (
                        <div className="space-y-2 text-center">
                          <CheckCircle2 className="mx-auto h-10 w-10 text-green-500" />
                          <div className="text-sm text-slate-600 font-bold">
                            {getFileReadyText(biFile)}
                          </div>
                          <p className="text-xs text-slate-500">{biFile.name}</p>
                        </div>
                      ) : (
                        <div className="space-y-2 text-center">
                          <Upload className="mx-auto h-10 w-10 text-slate-400 group-hover:text-blue-900 transition-colors" />
                          <div className="flex text-sm text-slate-600 justify-center">
                            <span className="font-bold text-blue-900 group-hover:text-blue-800">Carregar ficheiro</span>
                            <p className="pl-1">ou arraste e solte</p>
                          </div>
                          <p className="text-xs text-slate-500">
                            PNG, JPG, PDF até 5MB
                          </p>
                        </div>
                      )}
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*,.pdf" required onChange={handleBiChange} />
                    </label>
                  </div>

                  {/* Upload Certificado */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                      Cópia do Certificado de Habilitações
                    </label>
                    <label htmlFor="cert-upload" className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group relative">
                      {certFile ? (
                        <div className="space-y-2 text-center">
                          <CheckCircle2 className="mx-auto h-10 w-10 text-green-500" />
                          <div className="text-sm text-slate-600 font-bold">
                            {getFileReadyText(certFile)}
                          </div>
                          <p className="text-xs text-slate-500">{certFile.name}</p>
                        </div>
                      ) : (
                        <div className="space-y-2 text-center">
                          <Upload className="mx-auto h-10 w-10 text-slate-400 group-hover:text-blue-900 transition-colors" />
                          <div className="flex text-sm text-slate-600 justify-center">
                            <span className="font-bold text-blue-900 group-hover:text-blue-800">Carregar ficheiro</span>
                            <p className="pl-1">ou arraste e solte</p>
                          </div>
                          <p className="text-xs text-slate-500">
                            PNG, JPG, PDF até 5MB
                          </p>
                        </div>
                      )}
                      <input id="cert-upload" name="cert-upload" type="file" className="sr-only" accept="image/*,.pdf" required onChange={handleCertChange} />
                    </label>
                  </div>

                  <div className="pt-6">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-black text-xl px-8 py-5 rounded-xl shadow-[0_8px_0_rgba(202,138,4,1)] hover:shadow-[0_4px_0_rgba(202,138,4,1)] hover:translate-y-1 transition-all uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_8px_0_rgba(202,138,4,1)]"
                    >
                      {isSubmitting ? 'A Enviar...' : 'Concluir Inscrição'}
                    </button>
                  </div>
                </form>
              )}
            </div>
            
            {/* Urgency Information */}
            <div className="bg-red-50 border-t border-red-100 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="bg-red-100 p-2 rounded-full flex-shrink-0 mt-1">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-red-800 font-bold text-lg uppercase tracking-wide mb-1">
                    Atenção: Vagas Muito Limitadas!
                  </h4>
                  <p className="text-red-700 font-medium">
                    Devido à alta procura, as inscrições podem encerrar a qualquer momento. Submeta os seus dados o mais rápido possível para garantir a sua oportunidade de obter a carta de condução.
                  </p>
                </div>
              </div>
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

      {/* Urgency Modal */}
      {showUrgencyModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-300 border-4 border-red-500">
            <button 
              onClick={() => setShowUrgencyModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 bg-slate-100 rounded-full p-1 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-red-600 uppercase tracking-tight mb-2">Atenção!</h3>
              <p className="text-xl font-bold text-slate-800 mb-6">
                Está quase a terminar, você pode ser a última pessoa!
              </p>
              <button 
                onClick={() => setShowUrgencyModal(false)}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors uppercase tracking-wider"
              >
                Garantir Minha Vaga Agora
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Signup Toast */}
      {recentSignup && (
        <div className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-40 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border-l-4 border-yellow-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <p className="font-medium text-sm md:text-base">{recentSignup}</p>
          </div>
        </div>
      )}
    </div>
  );
}
