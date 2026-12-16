import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Otimizzi PDV: Sistema de Automação Comercial | Otimizzi",
  description:
    "Sistemas de automação comercial com PDV, emissão de NFC-e e NF-e, controle de estoque e integração com Pix e maquininhas. Varejo, atacado, indústrias e restaurantes.",
  alternates: { canonical: "/automacao" },
};

const WHATSAPP_AUTOMACAO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero conhecer o sistema de automação comercial.");

const WHATSAPP_DEMONSTRACAO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero agendar uma demonstração gratuita do sistema.");

const WHATSAPP_COMBO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero o sistema de automação comercial junto com o Certificado Digital.");

// Compra online: a página de planos e pagamento fica no sistema de assinaturas (Mac Studio),
// porque o GitHub Pages só serve páginas estáticas. Ver docs/venda-pelo-site.md do assinaturas.
const ASSINAR_ONLINE = "https://sistema.otimizzi.com/assinar";

export default function AutomacaoComercial() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
      
      {/* CABEÇALHO DA PÁGINA DE AUTOMAÇÃO */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/logo_nome.png"
                alt="Otimizzi Logo"
                width={150}
                height={55}
                className="object-contain"
              />
            </Link>
          </div>
          <nav className="hidden md:flex space-x-6 font-semibold text-sm text-[#1e3a5f]">
            <Link href="/" className="hover:text-[#f5a623] transition-colors">Voltar ao Início</Link>
            <a href="#segmentos" className="hover:text-[#f5a623] transition-colors">Segmentos</a>
            <a href="#recursos" className="hover:text-[#f5a623] transition-colors">Recursos</a>
            <a href="#app" className="hover:text-[#f5a623] transition-colors">App no Celular</a>
            <a href="#duvidas" className="hover:text-[#f5a623] transition-colors">Dúvidas</a>
            <a href="#assinar" className="hover:text-[#f5a623] transition-colors">Assinar</a>
          </nav>
          <div>
            <a 
              href={WHATSAPP_AUTOMACAO} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-purple-600 text-white px-5 py-2 rounded-full font-bold text-xs hover:bg-purple-700 transition-colors shadow-md uppercase tracking-wider"
            >
              Falar com Especialista
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION - AUTOMAÇÃO */}
        <section className="bg-gradient-to-br from-[#1e3a5f] to-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <span className="text-purple-400 font-bold text-xs uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                Otimizzi PDV · Automação Comercial
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-4 mb-6">
                Simplifique a Gestão da sua Empresa com a Otimizzi
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-2xl">
                Soluções completas de automação comercial para otimizar suas vendas, controlar estoque e emitir documentos fiscais com rapidez, segurança e total estabilidade.
              </p>
              <a 
                href={WHATSAPP_DEMONSTRACAO} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#f5a623] text-[#1e3a5f] px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors inline-flex items-center gap-2 shadow-lg"
              >
                Solicitar uma Demonstração Gratuita
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </a>
              <a
                href={ASSINAR_ONLINE}
                className="mt-4 sm:mt-0 sm:ml-4 border-2 border-white/70 text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-[#1e3a5f] transition-colors inline-flex items-center gap-2"
              >
                Assinar Online Agora
              </a>
            </div>
          </div>
          {/* Elemento visual abstrato de fundo */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <svg className="w-[500px] h-[500px]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
          </div>
        </section>

        {/* RECURSOS PRINCIPAIS: FISCAL & PAGAMENTO */}
        <section id="recursos" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              
              {/* Card Fiscal */}
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-3">Emissão Fiscal Descomplicada</h3>
                <p className="text-slate-600 leading-relaxed">
                  Fique 100% em dia com o fisco de forma automatizada. Nossos sistemas estão totalmente preparados para a emissão instantânea de <strong>Cupom Fiscal (NFC-e)</strong> e <strong>Nota Fiscal Eletrônica (NF-e)</strong>, tornando o fechamento de vendas muito mais ágil e sem burocracias.
                </p>
              </div>

              {/* Card Pagamentos */}
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-3">Integração Completa com Meios de Pagamento</h3>
                <p className="text-slate-600 leading-relaxed">
                  Conecte seu ponto de venda (PDV) diretamente às principais maquininhas de cartão (TEF/POS) e carteiras digitais. Receba pagamentos via <strong>Pix automatizado com confirmação em tela</strong>, cartões de crédito e débito, reduzindo erros operacionais e fraudes no caixa.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* APP OTIMIZZI PDV */}
        <section id="app" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-purple-600 font-bold text-xs uppercase tracking-widest bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                Otimizzi PDV · iPhone e Android
              </span>
              <h2 className="text-3xl font-extrabold text-[#1e3a5f] mt-4 mb-4">A sua loja inteira no celular</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Com o aplicativo Otimizzi PDV, o celular vira um ponto de venda completo, ligado ao sistema da loja.
                Venda no balcão, no corredor ou na porta do cliente, e acompanhe o movimento de onde estiver.
              </p>
              <a
                href={WHATSAPP_DEMONSTRACAO}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-md inline-block"
              >
                Ver o app funcionando
              </a>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["Venda com NFC-e e NF-e", "Emita a nota direto do celular, na hora da venda."],
                ["Preço e estoque na mão", "Leia o código de barras com a câmera e consulte na hora."],
                ["Conferência de estoque", "Confira o estoque com a loja aberta, sem parar as vendas."],
                ["Cadastro de produtos", "Cadastre itens e tire a foto do produto pelo próprio app."],
                ["Clientes e fiado", "Registre clientes, vendas no fiado e envie orçamentos."],
                ["O dia da loja", "A gerência acompanha vendas e caixas, com avisos no celular."],
              ].map(([titulo, texto]) => (
                <li key={titulo} className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                  <h3 className="font-bold text-[#1e3a5f] mb-1 flex items-center gap-2">
                    <span className="text-purple-600">✓</span> {titulo}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SEGMENTOS ATENDIDOS */}
        <section id="segmentos" className="py-20 bg-slate-100 border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Soluções Sob Medida para o seu Segmento</h2>
            <p className="text-slate-600 mb-16 max-w-2xl mx-auto">
              Desenvolvemos e implantamos sistemas moldados de acordo com a realidade e regras de operação do seu modelo de negócio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
              
              {/* Varejo */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                <div className="text-purple-600 font-bold mb-3 text-lg flex items-center gap-2">
                  <span>🛍️</span> Varejo
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Frente de caixa (PDV) ultra rápida, controle rígido de estoque, grade de produtos (tamanho/cor), histórico de clientes e relatórios estratégicos de faturamento.
                </p>
              </div>

              {/* Atacado */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                <div className="text-purple-600 font-bold mb-3 text-lg flex items-center gap-2">
                  <span>📦</span> Atacado
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Tabela de preços diferenciada por volume, controle de múltiplos depósitos, gerenciamento de pedidos de vendas, emissão em lote de NF-e e controle financeiro robusto.
                </p>
              </div>

              {/* Indústrias */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                <div className="text-purple-600 font-bold mb-3 text-lg flex items-center gap-2">
                  <span>🏭</span> Indústrias
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Controle da ordem de produção (OP), ficha técnica de produtos, rastreabilidade de lotes, cálculo de custo de matéria-prima e integração fiscal avançada.
                </p>
              </div>

              {/* Restaurantes */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60">
                <div className="text-purple-600 font-bold mb-3 text-lg flex items-center gap-2">
                  <span>🍽️</span> Restaurantes
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Gestão eficiente de mesas e comandas eletrônicas, impressão direcionada para a cozinha, controle de adicionais/combos, integração com delivery e fechamento rápido.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ASSINE ONLINE */}
        <section id="assinar" className="bg-white py-16 border-y border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-3">Assine online e comece hoje</h2>
            <p className="text-slate-600 mb-10 max-w-2xl mx-auto">
              Sem burocracia: escolha o plano, pague no cartão de crédito e receba o acesso na hora, por e-mail e WhatsApp.
            </p>
            <div className="grid gap-6 md:grid-cols-3 text-left mb-10">
              {[
                ["1", "Escolha o plano", "Veja os planos e o que cada um inclui."],
                ["2", "Pague no cartão", "Mensalidade no cartão de crédito, sem fidelidade."],
                ["3", "Crie o seu usuário", "O link chega na hora e a sua loja já nasce pronta para vender."],
              ].map(([n, t, d]) => (
                <div key={n} className="rounded-xl bg-slate-50 p-6 border border-slate-100">
                  <div className="w-9 h-9 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3">{n}</div>
                  <h3 className="font-bold text-[#1e3a5f] mb-1">{t}</h3>
                  <p className="text-sm text-slate-600">{d}</p>
                </div>
              ))}
            </div>
            <a
              href={ASSINAR_ONLINE}
              className="bg-[#f5a623] text-[#1e3a5f] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition-colors shadow-md inline-block"
            >
              Ver Planos e Assinar
            </a>
          </div>
        </section>

        {/* IMPLANTAÇÃO */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Da demonstração à primeira venda</h2>
            <p className="text-slate-600 mb-14 max-w-2xl mx-auto">
              Você não fica sozinho na troca de sistema. A Otimizzi acompanha cada etapa.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
              {[
                ["1", "Demonstração gratuita", "Mostramos o sistema funcionando com a realidade da sua loja."],
                ["2", "Configuração fiscal", "Deixamos NFC-e, NF-e e o Certificado Digital prontos para emitir."],
                ["3", "Cadastro e equipamentos", "Ajudamos com produtos, maquininhas, Pix e impressoras."],
                ["4", "Treinamento e suporte", "Treinamos a sua equipe e seguimos com suporte local em Cruz - CE."],
              ].map(([n, titulo, texto]) => (
                <div key={n} className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-4">
                    {n}
                  </div>
                  <h3 className="font-bold text-[#1e3a5f] mb-2">{titulo}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMBO SISTEMA + CERTIFICADO */}
        <section className="py-20 bg-gradient-to-br from-purple-700 to-[#1e3a5f] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            <div className="md:col-span-2">
              <span className="text-[#f5a623] font-bold text-xs uppercase tracking-widest">Tudo num lugar só</span>
              <h2 className="text-3xl font-extrabold mt-2 mb-4">Sistema + Certificado Digital e-CNPJ</h2>
              <p className="text-purple-100 leading-relaxed">
                Para emitir nota fiscal, sua empresa precisa de um Certificado Digital válido. A Otimizzi é Autoridade
                de Registro credenciada no ITI, então você resolve os dois no mesmo atendimento: emitimos o e-CNPJ e já
                deixamos instalado no sistema.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={WHATSAPP_COMBO}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f5a623] text-[#1e3a5f] px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors text-center shadow-lg"
              >
                Quero os dois
              </a>
              <Link
                href="/certificado-digital"
                className="border border-white/30 px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors text-center"
              >
                Sobre o Certificado Digital
              </Link>
            </div>
          </div>
        </section>

        {/* DÚVIDAS FREQUENTES */}
        <section id="duvidas" className="py-20 bg-slate-100 border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-10 text-center">Dúvidas frequentes</h2>
            <div className="space-y-4">
              {[
                ["Preciso de Certificado Digital para emitir NFC-e e NF-e?", "Sim. A emissão de nota fiscal eletrônica exige um Certificado Digital e-CNPJ válido. Como Autoridade de Registro credenciada no ITI, a Otimizzi emite o certificado e o instala no sistema para você."],
                ["Funciona com a minha maquininha e com Pix?", "O sistema se integra a maquininhas (TEF/POS) e a instituições de pagamento como Mercado Pago e Banco Inter, com Pix confirmado na tela. Confirmamos a compatibilidade com o seu equipamento na demonstração."],
                ["Dá para vender pelo celular?", "Sim. O aplicativo Otimizzi PDV, para iPhone e Android, faz vendas com NFC-e e NF-e, consulta de preço e estoque e cadastro de produtos, ligado ao sistema da loja."],
                ["Vocês ajudam a migrar do meu sistema atual?", "Sim. Acompanhamos a troca de sistema, o cadastro de produtos e o treinamento da equipe para a loja continuar vendendo."],
                ["Como funciona o suporte?", "O suporte é feito pela equipe da Otimizzi, aqui em Cruz - CE, pelo WhatsApp (88) 9 9997-4367."],
              ].map(([pergunta, resposta]) => (
                <details key={pergunta} className="group bg-white rounded-xl border border-slate-200 shadow-sm">
                  <summary className="list-none cursor-pointer p-5 font-bold text-[#1e3a5f] flex justify-between items-center gap-4 [&::-webkit-details-marker]:hidden">
                    {pergunta}
                    <span className="text-purple-600 text-xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-white py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-6">Pronto para dar o próximo passo rumo à eficiência?</h2>
            <p className="text-lg text-slate-600 mb-10">
              Pare de perder tempo com processos manuais e falhas de caixa. Deixe a tecnologia trabalhar a favor do crescimento da sua empresa.
            </p>
            <a 
              href={WHATSAPP_AUTOMACAO} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-purple-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition-colors shadow-md inline-block"
            >
              Falar com o Nosso Suporte Comercial
            </a>
            <a
              href={ASSINAR_ONLINE}
              className="mt-4 sm:mt-0 sm:ml-4 bg-[#f5a623] text-[#1e3a5f] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition-colors shadow-md inline-block"
            >
              Assinar Online
            </a>
          </div>
        </section>
      </main>

      {/* BOTÃO FLUTUANTE DO WHATSAPP */}
      <a
        href={WHATSAPP_AUTOMACAO}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp sobre automação comercial"
        className="fixed bottom-5 right-5 z-50 bg-green-500 text-white rounded-full p-4 shadow-xl hover:bg-green-600 hover:scale-105 transition-all"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* FOOTER SIMPLIFICADO */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900 text-center text-xs">
        <p className="mb-3 space-x-4">
          <a href="/privacidade" className="hover:text-[#f5a623] transition-colors">Política de Privacidade</a>
          <a href="/suporte" className="hover:text-[#f5a623] transition-colors">Suporte</a>
          <Link href="/certificado-digital" className="hover:text-[#f5a623] transition-colors">Certificado Digital</Link>
        </p>
        <p>&copy; {new Date().getFullYear()} Otimizzi Automação Comercial. Todos os direitos reservados.</p>
        <p className="mt-2 text-slate-600 font-mono">CNPJ: 32.381.563/0001-63 | Cruz - CE</p>
      </footer>

    </div>
  );
}