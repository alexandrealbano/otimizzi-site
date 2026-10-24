import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Energia Solar Fotovoltaica | Otimizzi",
  description:
    "Projetos de energia solar fotovoltaica com homologação e instalação técnica especializada, para residências, comércios e indústrias em Cruz - CE e região.",
  alternates: { canonical: "/energia-solar" },
};

const WHATSAPP_SOLAR =
  "https://wa.me/5588998242869?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero um orçamento de energia solar.");

export default function EnergiaSolar() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">

      {/* CABEÇALHO DA PÁGINA DE ENERGIA SOLAR */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <Link href="/">
            <Image
              src="/logo_nome.png"
              alt="Otimizzi Logo"
              width={150}
              height={55}
              className="object-contain"
            />
          </Link>
          <nav className="hidden sm:flex space-x-6 font-semibold text-sm text-[#1e3a5f]">
            <Link href="/" className="hover:text-[#f5a623] transition-colors">Voltar ao Início</Link>
            <a href="#etapas" className="hover:text-[#f5a623] transition-colors">Como Funciona</a>
            <a href="#atendemos" className="hover:text-[#f5a623] transition-colors">Quem Atendemos</a>
          </nav>
          <a
            href={WHATSAPP_SOLAR}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f5a623] text-[#1e3a5f] px-5 py-2 rounded-full font-bold text-xs hover:bg-yellow-500 transition-colors shadow-md uppercase tracking-wider"
          >
            Pedir Orçamento
          </a>
        </div>
      </header>

      <main>
        {/* HERO SECTION - ENERGIA SOLAR */}
        <section className="bg-gradient-to-br from-[#1e3a5f] to-slate-900 text-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-[#f5a623] font-bold text-xs uppercase tracking-widest bg-[#f5a623]/10 px-3 py-1 rounded-full border border-[#f5a623]/20">
                Engenharia Fotovoltaica
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-4 mb-6">
                Gere sua própria energia e reduza o custo da conta de luz
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-2xl">
                Projetos personalizados de energia solar com homologação e instalação técnica especializada,
                para garantir o melhor retorno do seu investimento.
              </p>
              <a
                href={WHATSAPP_SOLAR}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f5a623] text-[#1e3a5f] px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors inline-block shadow-lg"
              >
                Solicitar Orçamento pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* ETAPAS */}
        <section id="etapas" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Do projeto à geração de energia</h2>
            <p className="text-slate-600 mb-14 max-w-2xl mx-auto">
              A Otimizzi cuida de todo o caminho, para você só se preocupar em economizar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
              {[
                ["1", "Projeto personalizado", "Dimensionamos o sistema de acordo com o seu consumo e o espaço disponível."],
                ["2", "Homologação", "Cuidamos da documentação e da aprovação junto à concessionária de energia."],
                ["3", "Instalação técnica", "Instalação feita por equipe técnica especializada, com foco em segurança."],
                ["4", "Pronto para economizar", "Com o sistema ativo, você passa a gerar a sua própria energia limpa."],
              ].map(([n, titulo, texto]) => (
                <div key={n} className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#f5a623] text-[#1e3a5f] font-bold flex items-center justify-center mb-4">
                    {n}
                  </div>
                  <h3 className="font-bold text-[#1e3a5f] mb-2">{titulo}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUEM ATENDEMOS */}
        <section id="atendemos" className="py-20 bg-slate-100 border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-14">Soluções para cada perfil</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                ["🏠", "Residências", "Reduza a conta de luz da sua casa com um sistema dimensionado para a sua rotina."],
                ["🏪", "Comércios", "Diminua um dos custos fixos do seu negócio e ganhe previsibilidade no orçamento."],
                ["🏭", "Indústrias e usinas", "Engenharia fotovoltaica para projetos de maior porte, com acompanhamento técnico."],
              ].map(([icone, titulo, texto]) => (
                <div key={titulo} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                  <div className="text-[#1e3a5f] font-bold mb-3 text-lg flex items-center gap-2">
                    <span>{icone}</span> {titulo}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ + CTA FINAL */}
        <section className="bg-white py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-6">Ficou com alguma dúvida?</h2>
            <p className="text-lg text-slate-600 mb-10">
              Veja as perguntas mais frequentes sobre energia solar ou fale direto com o nosso time de engenharia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://faqsolar.otmzi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-50 text-blue-700 border border-blue-100 px-8 py-4 rounded-lg font-bold hover:bg-blue-100 transition-colors"
              >
                Acessar FAQ de Energia Solar
              </a>
              <a
                href={WHATSAPP_SOLAR}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f5a623] text-[#1e3a5f] px-8 py-4 rounded-lg font-bold hover:bg-yellow-500 transition-colors shadow-md"
              >
                Falar com Energia Solar: (88) 9 9824-2869
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER SIMPLIFICADO */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Otimizzi Energia Solar. Todos os direitos reservados.</p>
        <p className="mt-2 text-slate-600 font-mono">CNPJ: 32.381.563/0001-63 | Cruz - CE</p>
      </footer>

    </div>
  );
}
