<script src="https://cdn.tailwindcss.com"></script>
import React, { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle2, ShieldCheck, Zap, MessageSquare } from 'lucide-react';

const ChatSpyClone = () => {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps = [
    {
      id: 'intro',
      title: "DESCUBRA COMO ACESSAR QUALQUER CONVERSA DE WHATSAPP",
      subtitle: "A ferramenta secreta usada por especialistas para monitorar e analisar chats em tempo real.",
      cta: "QUERO ACESSAR AGORA",
      color: "bg-blue-600"
    },
    {
      id: 'quiz-1',
      question: "Você já tentou usar ferramentas de espionagem antes?",
      options: [
        { text: "Sim, mas não funcionaram", value: "fail" },
        { text: "Não, é minha primeira vez", value: "new" },
        { text: "Já usei e quero algo melhor", value: "upgrade" }
      ]
    },
    {
      id: 'quiz-2',
      question: "Qual o seu objetivo principal com o Chat Spy?",
      options: [
        { text: "Segurança Familiar", value: "family" },
        { text: "Monitoramento Profissional", value: "pro" },
        { text: "Curiosidade/Outros", value: "other" }
      ]
    },
    {
      id: 'loading',
      title: "ANALISANDO DISPONIBILIDADE...",
      subtitle: "Verificando se ainda temos vagas para o seu perfil no servidor...",
      isLoading: true
    },
    {
      id: 'final',
      title: "ACESSO LIBERADO!",
      subtitle: "Parabéns! Você foi aprovado para testar a ferramenta. Clique no botão abaixo para ir para a página de ativação.",
      cta: "ATIVAR MINHA CONTA AGORA",
      color: "bg-green-600"
    }
  ];

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setStep(prev => prev + 1);
      setIsAnimating(false);
    }, 400);
  };

  useEffect(() => {
    if (steps[step]?.isLoading) {
      const timer = setTimeout(() => {
        handleNext();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500">
      <header className="py-6 px-4 flex justify-center border-b border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <MessageSquare size={24} className="text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter italic">CHAT<span className="text-blue-500">SPY</span></span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[80vh]">
        <div className={`w-full transition-all duration-300 transform ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          
          {step === 0 && (
            <div className="text-center space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-1 rounded-full text-sm font-bold border border-blue-500/20 mb-4">
                <Zap size={14} /> SISTEMA ATUALIZADO 2026
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                {steps[0].title}
              </h1>
              <p className="text-slate-400 text-lg md:text-xl max-w-lg mx-auto">
                {steps[0].subtitle}
              </p>
              <button 
                onClick={handleNext}
                className={`${steps[0].color} w-full py-5 rounded-2xl text-xl font-black hover:scale-105 transition-transform shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center justify-center gap-3 group`}
              >
                {steps[0].cta} <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex justify-center gap-6 text-slate-500 text-xs font-medium pt-8">
                <span className="flex items-center gap-1"><ShieldCheck size={14} /> 100% Seguro</span>
                <span className="flex items-center gap-1"><CheckCircle2 size={14} /> Acesso Imediato</span>
              </div>
            </div>
          )}

          {(step === 1 || step === 2) && (
            <div className="space-y-8">
              <div className="text-center">
                <div className="text-slate-500 text-sm font-bold mb-2 uppercase tracking-widest">
                  Pergunta {step}/2
                </div>
                <h2 className="text-3xl font-bold text-center leading-snug">
                  {steps[step].question}
                </h2>
              </div>
              <div className="grid gap-4">
                {steps[step].options.map((opt, idx) => (
                  <button 
                    key={idx}
                    onClick={handleNext}
                    className="w-full p-5 text-left rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500 hover:bg-slate-800 transition-all group flex justify-between items-center"
                  >
                    <span className="text-lg font-medium">{opt.text}</span>
                    <ChevronRight size={20} className="text-slate-600 group-hover:text-blue-500 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-6">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
              <h2 className="text-2xl font-bold">{steps[3].title}</h2>
              <p className="text-slate-400">{steps[3].subtitle}</p>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-8">
              <div className="bg-green-500/20 text-green-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                <CheckCircle2 size={48} />
              </div>
              <h1 className="text-5xl font-black leading-tight">
                {steps[4].title}
              </h1>
              <p className="text-slate-400 text-lg max-w-md mx-auto">
                {steps[4].subtitle}
              </p>
              <button 
                onClick={() => window.location.href = 'https://checkout.pay.link/seu-link-aqui'} 
                className={`${steps[4].color} w-full py-6 rounded-2xl text-2xl font-black hover:scale-105 transition-transform shadow-[0_0_40px_rgba(22,163,74,0.4)] flex items-center justify-center gap-3 group`}
              >
                {steps[4].cta} <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-slate-600 text-xs space-y-4">
        <div className="flex justify-center gap-4 underline underline-offset-4">
          <a href="#">Termos de Uso</a>
          <a href="#">Política de Privacidade</a>
        </div>
        <p>© 2026 ChatSpy - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default ChatSpyClone;
