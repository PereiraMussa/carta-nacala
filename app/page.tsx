'use client';

import { useState, useRef } from 'react';
import { CheckCircle2, Calendar, MapPin, Clock, Facebook, Mail, Anchor } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Header / Logos */}
      <header className="w-full py-4 px-4 md:px-8 border-b border-gray-100 bg-white shadow-sm z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap justify-between items-center gap-y-6 gap-x-4">
          
          {/* Left: Wani Maiaia Logo */}
          <div className="flex items-center gap-2 md:gap-3 order-1 md:order-1 flex-shrink-0">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-blue-900 rounded-full flex items-center justify-center text-yellow-400 font-bold text-xl md:text-2xl shadow-md border-2 border-white ring-2 ring-blue-900/20">
              W
            </div>
            <div className="font-black text-blue-900 leading-none text-sm md:text-base tracking-tight">
              WANI<br/>MAIAIA
            </div>
          </div>

          {/* Center: Central Logo & Text */}
          <div className="text-center flex flex-col items-center order-3 md:order-2 w-full md:w-auto flex-grow">
            {/* Central Logo - More prominent */}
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
            <div className="w-12 h-1 bg-red-600 mx-auto my-2 rounded-full"></div>
            <p className="text-xs md:text-sm text-slate-600 uppercase tracking-widest font-semibold text-center max-w-[250px] md:max-w-none">Vereação da Juventude, Cultura e Desporto</p>
          </div>

          {/* Right: 50 Anos Logo */}
          <div className="flex items-center gap-2 order-2 md:order-3 flex-shrink-0">
             <div className="flex flex-col items-end text-right">
               <div className="text-red-600 font-black text-3xl md:text-5xl italic leading-none drop-shadow-sm">50</div>
               <div className="text-[8px] md:text-[10px] leading-tight text-slate-600 font-bold uppercase tracking-wider mt-1">
                 Anos<br/>Independência
               </div>
             </div>
          </div>

        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="space-y-8">
            <h1 className="flex flex-col uppercase tracking-tighter">
              <span className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-2 drop-shadow-sm">
                Carta de Condução
              </span>
              <div className="my-3">
                <span className="text-6xl md:text-7xl lg:text-8xl font-black text-white bg-red-600 border-4 border-yellow-400 px-6 py-2 rounded-3xl shadow-2xl transform -rotate-3 inline-block">
                  MAHALA
                </span>
              </div>
              <span className="text-3xl md:text-4xl font-black text-blue-900 mt-2 tracking-wide">
                Para Jovens
              </span>
            </h1>
            
            <div className="space-y-4 text-lg md:text-xl text-slate-700">
              <p className="font-bold text-2xl text-slate-900">
                Tens 18 a 35 anos e sonhas em obter a tua Carta de Condução?
              </p>
              <p>
                O Conselho Municipal da Cidade de Nacala, por iniciativa do Edil Faruk Nuro, abre inscrições <span className="font-bold text-red-600">Mahala</span>.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-bl-full -z-10 opacity-50"></div>
              <h3 className="text-2xl font-bold text-white bg-red-600 inline-block px-4 py-1 rounded-lg mb-6 transform -rotate-2 shadow-md">
                Requisitos:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-lg font-medium">
                  <CheckCircle2 className="text-red-600 flex-shrink-0" size={28} />
                  <span>Bilhete de Identidade (BI)</span>
                </li>
                <li className="flex items-center gap-3 text-lg font-medium">
                  <CheckCircle2 className="text-red-600 flex-shrink-0" size={28} />
                  <span>Certificado de Habilitações Literárias</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-red-100 p-3 rounded-full text-red-600 flex-shrink-0">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">De 16 a 30 de Março</p>
                  <p className="text-slate-600 flex items-center gap-1 mt-1"><Clock size={16}/> 07:30 - 15:30</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-red-100 p-3 rounded-full text-red-600 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Local das Inscrições</p>
                  <p className="text-slate-600 mt-1">Conselho Municipal da Cidade de Nacala</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-red-600 text-white font-bold px-4 py-2 rounded-md uppercase tracking-wider text-sm inline-block shadow-md">
                  Vagas Limitadas
                </span>
                <p className="text-xl font-bold italic text-slate-800">
                  Aproveita esta oportunidade e garante o teu futuro!
                </p>
              </div>
              <Link href="/inscricao" className="w-full md:w-auto inline-block">
                <button className="w-full md:w-auto bg-blue-900 border-4 border-yellow-400 hover:bg-blue-800 text-white font-bold text-xl px-8 py-4 rounded-xl shadow-[0_0_15px_rgba(250,204,21,0.5)] transition-all animate-shake-button">
                  Quero me Inscrever
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Image/Visual */}
          <div className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl group bg-slate-100">
            {/* Imagem principal */}
            <Image 
              src="/hero-image.jpg" 
              alt="Jovem com carta de condução" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent"></div>
            
            {/* Overlay content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center">
              <div className="w-16 h-1 bg-yellow-400 mx-auto mb-6 rounded-full"></div>
              <h3 className="text-3xl font-black uppercase tracking-widest mb-2">Juntos por um Nacala</h3>
              <p className="text-sm font-bold text-yellow-400 uppercase tracking-widest">Próspero, Inovador e Livre de Erosão</p>
            </div>
          </div>

        </div>

        {/* VSL and Comments Section */}
        <div className="mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-black text-blue-900 uppercase tracking-tight mb-4">
              Veja o Recado do Nosso Presidente
            </h2>
            <div className="w-32 h-1.5 bg-yellow-400 mx-auto rounded-full"></div>
          </div>
          
          {/* Video Player */}
          <div 
            className="relative w-full max-w-md mx-auto aspect-[9/16] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-200 mb-10 flex items-center justify-center cursor-pointer group"
            onClick={togglePlay}
          >
            <video 
              ref={videoRef}
              className="w-full h-full object-cover"
              playsInline
              preload="metadata"
              controlsList="nodownload"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source src="/video.mp4" type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeos.
            </video>
            
            {/* Custom Play Button Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-colors">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.5)] transform group-hover:scale-110 transition-transform z-10">
                  <div className="w-0 h-0 border-t-[12px] md:border-t-[16px] border-t-transparent border-l-[20px] md:border-l-[24px] border-l-blue-900 border-b-[12px] md:border-b-[16px] border-b-transparent ml-2 md:ml-3"></div>
                </div>
              </div>
            )}
          </div>

          {/* CTA Button under Video */}
          <div className="flex justify-center mb-20">
            <Link href="/inscricao">
              <button className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold text-sm px-6 py-3 rounded-lg shadow-md transition-all animate-shake-button uppercase tracking-wide">
                Quero me Inscrever
              </button>
            </Link>
          </div>

          {/* Comments Section */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <span className="bg-blue-100 text-blue-900 p-2 rounded-lg">💬</span>
              O que o povo está dizendo
            </h3>
            
            <div className="space-y-8">
              {[
                { name: "João Silva", time: "Há 2 horas", text: "Nosso presidente é a melhor pessoa! Sempre pensando no futuro dos jovens de Nacala. Parabéns pela iniciativa!", likes: 45 },
                { name: "Maria Fernanda", time: "Há 3 horas", text: "Que orgulho do nosso presidente! Essa oportunidade da carta de condução vai mudar a vida do meu filho. Muito obrigada!", likes: 32 },
                { name: "Carlos Mendes", time: "Há 5 horas", text: "Finalmente um líder que cumpre o que promete. O melhor presidente que Nacala já teve, sem dúvidas.", likes: 89 },
                { name: "Ana Paula", time: "Há 6 horas", text: "Iniciativa maravilhosa. O nosso presidente sempre com os olhos voltados para o desenvolvimento da nossa juventude.", likes: 27 },
                { name: "Pedro Henrique", time: "Há 8 horas", text: "Isso sim é trabalhar pelo povo! Nosso presidente é nota 1000. Já garanti a minha inscrição.", likes: 56 },
                { name: "Luciana Costa", time: "Há 10 horas", text: "Nunca vi alguém se importar tanto com a gente. O presidente é a melhor pessoa, que Deus o abençoe sempre!", likes: 112 },
                { name: "Roberto Almeida", time: "Há 12 horas", text: "Excelente projeto! A carta de condução abre muitas portas para o emprego. Parabéns ao nosso presidente pela visão.", likes: 41 },
                { name: "Juliana Martins", time: "Há 14 horas", text: "Estou emocionada com essa chance. Nosso presidente realmente escuta as necessidades da população.", likes: 63 },
                { name: "Fernando Souza", time: "Há 1 dia", text: "Um homem de palavra! Prometeu ajudar os jovens e está cumprindo. O melhor presidente!", likes: 94 },
                { name: "Camila Rodrigues", time: "Há 1 dia", text: "Nacala está no caminho certo com essa liderança. Nosso presidente é a melhor pessoa para guiar nossa cidade.", likes: 78 },
              ].map((comment, i) => (
                <div key={i} className="flex gap-4 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex-shrink-0 flex items-center justify-center text-blue-900 font-bold text-lg">
                    {comment.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <h4 className="font-bold text-slate-800">{comment.name}</h4>
                      <span className="text-xs text-slate-500">{comment.time}</span>
                    </div>
                    <p className="text-slate-700 mb-2">{comment.text}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                      <button className="hover:text-blue-600 transition-colors font-bold">Curtir</button>
                      <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full text-xs">👍 {comment.likes}</span>
                      <button className="hover:text-blue-600 transition-colors">Responder</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-blue-900 text-white py-8 mt-12 border-t-4 border-yellow-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
             <h4 className="font-bold text-lg mb-2">Contactos</h4>
             <div className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-2 hover:text-yellow-400 transition-colors">
                  <Facebook size={20} className="text-blue-400" />
                  <span className="font-medium">Autarquia de Nacala</span>
                </a>
                <a href="mailto:info@cmnacala.gov.mz" className="flex items-center gap-2 hover:text-yellow-400 transition-colors">
                  <Mail size={20} className="text-blue-400" />
                  <span className="font-medium">info@cmnacala.gov.mz</span>
                </a>
             </div>
          </div>
          
          <div className="text-center md:text-right text-sm text-blue-200">
            <p>&copy; {new Date().getFullYear()} Conselho Municipal da Cidade de Nacala.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
