import Image from "next/image";

const WHATSAPP_DEMONSTRACAO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero agendar uma demonstração gratuita do sistema.");

const WHATSAPP_CERTIFICADO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero emitir um Certificado Digital.");

const WHATSAPP_COMBO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero o sistema Otimizzi PDV junto com o Certificado Digital.");

// Planos e pagamento ficam no sistema de assinaturas (ver app/automacao/page.tsx).
const ASSINAR_ONLINE = "https://sistema.otimizzi.com/assinar";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
      
      {/* 1. CABEÇALHO (Header) */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <div className="flex-shrink-0">
            {/* Logo da Otimizzi */}
            <Image
              src="/logo_nome.png"
              alt="Otimizzi Logo"
              width={180}
              height={65}
              className="object-contain"
              priority
            />
          </div>
          
          {/* Menu Desktop */}
          <nav className="hidden lg:flex space-x-6 font-semibold text-sm text-[#1e3a5f]">
            <a href="#" className="hover:text-[#f5a623] transition-colors pb-1">Início</a>
            <a href="/automacao" className="hover:text-[#f5a623] transition-colors pb-1">Otimizzi PDV</a>
            <a href="/certificado-digital" className="hover:text-[#f5a623] transition-colors pb-1">Certificado Digital</a>
            <a href={ASSINAR_ONLINE} className="hover:text-[#f5a623] transition-colors pb-1">Planos</a>
            <a href="#contato" className="hover:text-[#f5a623] transition-colors pb-1">Contato</a>
          </nav>

          {/* Menu Mobile (sem JS: usa <details> nativo) */}
          <details className="lg:hidden relative group">
            <summary
              aria-label="Abrir menu"
              className="list-none cursor-pointer p-2 text-[#1e3a5f] [&::-webkit-details-marker]:hidden"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </summary>
            <nav className="absolute right-0 mt-3 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 flex flex-col font-semibold text-sm text-[#1e3a5f]">
              <a href="#" className="px-5 py-3 hover:bg-slate-50 hover:text-[#f5a623] transition-colors">Início</a>
              <a href="/automacao" className="px-5 py-3 hover:bg-slate-50 hover:text-[#f5a623] transition-colors">Otimizzi PDV</a>
              <a href="/certificado-digital" className="px-5 py-3 hover:bg-slate-50 hover:text-[#f5a623] transition-colors">Certificado Digital</a>
              <a href={ASSINAR_ONLINE} className="px-5 py-3 hover:bg-slate-50 hover:text-[#f5a623] transition-colors">Planos</a>
              <a href="#contato" className="px-5 py-3 hover:bg-slate-50 hover:text-[#f5a623] transition-colors">Contato</a>
            </nav>
          </details>

          {/* Botão de Orçamento */}
          <div className="hidden md:block">
            <a 
              href="#contato" 
              className="bg-[#f5a623] text-[#1e3a5f] px-6 py-2 rounded-full font-bold text-sm hover:bg-yellow-500 transition-colors shadow-md"
            >
              FALE CONOSCO
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION */}
        <section className="bg-gradient-to-br from-[#1e3a5f] to-slate-900 text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                O sistema da sua loja e o seu Certificado Digital num lugar só
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl">
                Venda com o Otimizzi PDV, emita NFC-e e NF-e e controle o estoque. O certificado sai direto com a nossa Autoridade de Registro, credenciada no ITI.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={ASSINAR_ONLINE}
                  className="bg-[#f5a623] text-[#1e3a5f] px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors shadow-lg text-center"
                >
                  Ver Planos do Otimizzi PDV
                </a>
                <a
                  href={WHATSAPP_CERTIFICADO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/40 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors text-center"
                >
                  Emitir Certificado Digital
                </a>
              </div>
            </div>

            {/* Atalhos para os dois produtos */}
            <div className="space-y-5">
              <a href="/automacao" className="flex items-start gap-5 bg-white rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-transform">
                <span className="p-3 bg-purple-100 text-purple-600 rounded-xl shrink-0">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                </span>
                <span>
                  <span className="block text-xl font-bold text-[#1e3a5f] mb-1">Otimizzi PDV</span>
                  <span className="block text-sm text-slate-600 leading-relaxed">Frente de caixa, nota fiscal, estoque, Pix e maquininhas. No computador e no celular.</span>
                  <span className="block mt-3 text-sm font-bold text-purple-700">Conhecer o sistema →</span>
                </span>
              </a>
              <a href="/certificado-digital" className="flex items-start gap-5 bg-white rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-transform">
                <span className="p-3 bg-purple-100 text-purple-600 rounded-xl shrink-0">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </span>
                <span>
                  <span className="block text-xl font-bold text-[#1e3a5f] mb-1">Certificado Digital</span>
                  <span className="block text-sm text-slate-600 leading-relaxed">e-CPF e e-CNPJ, modelos A1 e A3. Validação na nossa loja ou na sua empresa.</span>
                  <span className="block mt-3 text-sm font-bold text-purple-700">Ver tipos e como emitir →</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. OTIMIZZI PDV */}
        <section id="sistema" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Otimizzi PDV: venda, emita a nota e acompanhe a loja</h2>
              <p className="text-slate-600 leading-relaxed">
                Um sistema de automação comercial para varejo, atacado, indústrias e restaurantes, com aplicativo para iPhone e Android.
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                ["NFC-e e NF-e", "Emita o cupom e a nota fiscal na hora da venda, no caixa ou pelo celular."],
                ["Pix e maquininhas", "Pix com confirmação na tela e integração com cartão de crédito e débito."],
                ["Controle de estoque", "Consulte preço e estoque pela câmera do celular e confira tudo com a loja aberta."],
                ["Clientes e fiado", "Registre clientes, vendas no fiado e envie orçamentos."],
                ["O dia da loja no celular", "A gerência acompanha vendas e caixas, com avisos no celular."],
                ["Implantação e suporte local", "Ajudamos na troca de sistema, treinamos a equipe e atendemos aqui em Cruz - CE."],
              ].map(([titulo, texto]) => (
                <li key={titulo} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h3 className="font-bold text-[#1e3a5f] mb-2">{titulo}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={ASSINAR_ONLINE}
                className="bg-[#f5a623] text-[#1e3a5f] px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors text-center shadow-md"
              >
                Ver Planos e Assinar
              </a>
              <a
                href={WHATSAPP_DEMONSTRACAO}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors text-center shadow-md"
              >
                Agendar Demonstração Gratuita
              </a>
              <a href="/automacao" className="text-purple-700 font-bold text-sm hover:text-purple-900 transition-colors text-center sm:ml-2">
                Ver todos os recursos →
              </a>
            </div>
          </div>
        </section>

        {/* 4. CERTIFICADO DIGITAL */}
        <section id="certificados" className="bg-slate-100 py-20 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Certificado Digital direto com a Autoridade de Registro</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                A Otimizzi é <strong>Autoridade de Registro credenciada no ITI</strong>, vinculada à AC VALID. A nossa própria equipe confere os documentos, faz a validação e entrega o certificado funcionando.
              </p>
              <ul className="space-y-3 text-sm text-slate-700 mb-8">
                {[
                  "Emissão sem intermediários, do pedido à instalação",
                  "Validação presencial na nossa loja ou na sua empresa",
                  "Instalação no computador ou no sistema da loja",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={WHATSAPP_CERTIFICADO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors text-center shadow-md"
                >
                  Emitir pelo WhatsApp
                </a>
                <a href="/certificado-digital" className="text-purple-700 font-bold text-sm hover:text-purple-900 transition-colors text-center sm:ml-2">
                  Tipos, documentos e dúvidas →
                </a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-purple-700 mb-2">Para empresas</p>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-3">e-CNPJ</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Para emitir NF-e e NFC-e, enviar SPED, eSocial e DCTFWeb e acessar o e-CAC da empresa.
                </p>
              </div>
              <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-bold text-purple-700 mb-2">Para pessoas</p>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-3">e-CPF</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Para assinar documentos com validade jurídica e acessar o Imposto de Renda, o e-CAC e os sistemas do Judiciário.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. COMBO SISTEMA + CERTIFICADO */}
        <section className="bg-gradient-to-br from-purple-700 to-[#1e3a5f] text-white py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold mb-3">Vai começar a emitir nota fiscal?</h2>
              <p className="text-purple-100 leading-relaxed">
                Você precisa de um sistema e de um e-CNPJ válido. Resolva os dois no mesmo atendimento: emitimos o certificado e já deixamos instalado no Otimizzi PDV.
              </p>
            </div>
            <a
              href={WHATSAPP_COMBO}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f5a623] text-[#1e3a5f] px-8 py-4 rounded-lg font-bold hover:bg-yellow-500 transition-colors text-center shadow-lg shrink-0"
            >
              Quero os dois
            </a>
          </div>
        </section>

        {/* 6. CONTATO DIRETO E ATENDIMENTO */}
        <section id="contato" className="bg-slate-100 py-20 border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Fale Conosco</h2>
            <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
              Escolha o canal de atendimento ideal para a sua necessidade e fale diretamente com a nossa equipe técnica comercial especialista.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card Contato Otimizzi PDV */}
              <a 
                href={WHATSAPP_DEMONSTRACAO} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-200 flex flex-col items-center hover:border-purple-300 transition-all group"
              >
                <div className="p-3 bg-purple-50 text-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <h4 className="font-bold text-[#1e3a5f] mb-1">Otimizzi PDV e Informática</h4>
                <p className="text-xs text-slate-500 mb-4">Sistema para a loja, planos e demonstração</p>
                <span className="text-purple-600 font-bold text-sm bg-purple-50 px-4 py-1.5 rounded-full">(88) 9 9997-4367</span>
              </a>

              {/* Card Contato Certificado Digital */}
              <a 
                href={WHATSAPP_CERTIFICADO} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-200 flex flex-col items-center hover:border-purple-300 transition-all group"
              >
                <div className="p-3 bg-purple-50 text-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <h4 className="font-bold text-[#1e3a5f] mb-1">Certificado Digital</h4>
                <p className="text-xs text-slate-500 mb-4">Emissão e renovação de e-CPF e e-CNPJ</p>
                <span className="text-purple-600 font-bold text-sm bg-purple-50 px-4 py-1.5 rounded-full">(88) 9 9997-4367</span>
              </a>

              {/* Card Contato Material Elétrico */}
              <a 
                href="https://wa.me/5588996523134" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-200 flex flex-col items-center hover:border-blue-400 transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h4 className="font-bold text-[#1e3a5f] mb-1">Materiais Elétricos</h4>
                <p className="text-xs text-slate-500 mb-4">Loja especializada e componentes elétricos</p>
                <span className="text-blue-600 font-bold text-sm bg-blue-50 px-4 py-1.5 rounded-full">(88) 9 9652-3134</span>
              </a>

            </div>
          </div>
        </section>

      </main>

      {/* 7. RODAPÉ (Footer) */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Image src="/logo_nome.png" alt="Otimizzi Logo" width={150} height={50} className="mb-4 brightness-0 invert" />
            <p className="text-sm text-slate-400 mt-4 leading-relaxed">
              Sistema Otimizzi PDV para a sua loja, Certificado Digital e materiais elétricos em Cruz - CE.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 tracking-wider uppercase text-xs">Canais de Atendimento</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <span className="block font-semibold text-slate-300 text-xs">TI, Automação e Certificados:</span>
                <a href="https://wa.me/5588999974367" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5a623] transition-colors">(88) 9 9997-4367</a>
              </li>
              <li>
                <span className="block font-semibold text-slate-300 text-xs">Loja de Material Elétrico:</span>
                <a href="https://wa.me/5588996523134" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5a623] transition-colors">(88) 9 9652-3134</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 tracking-wider uppercase text-xs">Onde Estamos</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Rua 6 de Abril, 466, Loja 08<br />
              Centro — Cruz - CE<br />
              CEP: 62595-000
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 tracking-wider uppercase text-xs">Documentos Legais</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a 
                  href="/dpn.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#f5a623] transition-colors"
                >
                  Declaração de Práticas de Negócios (DPN)
                </a>
              </li>
              <li>
                <a 
                  href="/dpc-ac-validv5.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#f5a623] transition-colors"
                >
                  DPC - AC VALID V5
                </a>
              </li>
              <li>
                <a href="/privacidade" className="hover:text-[#f5a623] transition-colors">
                  Política de Privacidade do Otimizzi PDV
                </a>
              </li>
              <li>
                <a href="/suporte" className="hover:text-[#f5a623] transition-colors">
                  Suporte do Otimizzi PDV
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Otimizzi. Todos os direitos reservados.</p>
          <p className="font-mono">CNPJ: 32.381.563/0001-63</p>
        </div>
      </footer>

    </div>
  );
}