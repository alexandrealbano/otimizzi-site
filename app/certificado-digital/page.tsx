import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Certificado Digital e-CPF e e-CNPJ em Cruz - CE | AR Otimizzi",
  description:
    "A Otimizzi é Autoridade de Registro (AR) credenciada no ITI, vinculada à AC VALID. Emissão e renovação de Certificado Digital e-CPF e e-CNPJ (A1 e A3) em Cruz - CE, com validação presencial na loja ou na sua empresa.",
  alternates: { canonical: "/certificado-digital" },
};

const WHATSAPP_CERTIFICADO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero emitir um Certificado Digital.");

const WHATSAPP_RENOVACAO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero renovar o meu Certificado Digital.");

const WHATSAPP_COMBO =
  "https://wa.me/5588999974367?text=" +
  encodeURIComponent("Olá! Vim pelo site da Otimizzi e quero o Certificado Digital junto com o sistema de automação comercial.");

export default function CertificadoDigital() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">

      {/* CABEÇALHO DA PÁGINA DE CERTIFICADOS */}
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
          <nav className="hidden md:flex space-x-6 font-semibold text-sm text-[#1e3a5f]">
            <Link href="/" className="hover:text-[#f5a623] transition-colors">Voltar ao Início</Link>
            <a href="#tipos" className="hover:text-[#f5a623] transition-colors">Tipos</a>
            <a href="#como-emitir" className="hover:text-[#f5a623] transition-colors">Como Emitir</a>
            <a href="#duvidas" className="hover:text-[#f5a623] transition-colors">Dúvidas</a>
          </nav>
          <a
            href={WHATSAPP_CERTIFICADO}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 text-white px-5 py-2 rounded-full font-bold text-xs hover:bg-purple-700 transition-colors shadow-md uppercase tracking-wider"
          >
            Emitir Agora
          </a>
        </div>
      </header>

      <main>
        {/* HERO SECTION - CERTIFICADO DIGITAL */}
        <section className="bg-gradient-to-br from-[#1e3a5f] to-slate-900 text-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-purple-300 font-bold text-xs uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                Autoridade de Registro credenciada no ITI · ICP-Brasil
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-4 mb-6">
                Seu Certificado Digital <span className="whitespace-nowrap">e-CPF</span> ou <span className="whitespace-nowrap">e-CNPJ</span>, sem complicação
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-2xl">
                A Otimizzi é uma <strong className="text-white">Autoridade de Registro (AR) credenciada no ITI</strong>,
                vinculada à AC VALID. Você emite ou renova o seu certificado direto com quem faz a validação, aqui em
                Cruz - CE, sem intermediários.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={WHATSAPP_CERTIFICADO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#f5a623] text-[#1e3a5f] px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  Quero meu Certificado
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
                <a
                  href={WHATSAPP_RENOVACAO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/30 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
                >
                  Meu certificado vai vencer
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIAL: AUTORIDADE DE REGISTRO */}
        <section className="py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-2">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Somos a própria Autoridade de Registro</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Na ICP-Brasil, só uma Autoridade de Registro credenciada pode fazer a validação presencial de quem
                  solicita um certificado digital. A Otimizzi é uma delas: credenciada no ITI (Instituto Nacional de
                  Tecnologia da Informação) e vinculada às cadeias da AC VALID.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Isso quer dizer que o seu atendimento não é repassado para terceiros. Quem confere os seus documentos,
                  faz a validação e entrega o certificado é a nossa própria equipe de agentes de registro.
                </p>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  ["🏛️", "Credenciada no ITI", "AR habilitada na Infraestrutura de Chaves Públicas Brasileira, seguindo as normas da ICP-Brasil."],
                  ["🔗", "Vinculada à AC VALID", "Certificados emitidos pela AC VALID, uma das autoridades certificadoras da ICP-Brasil."],
                  ["🧬", "Validação presencial com biometria", "Agentes de registro treinados e autorizados confirmam a sua identidade com segurança."],
                  ["🏢", "Atendimento na sua empresa", "Fazemos a validação na nossa loja ou vamos até a sua casa ou escritório."],
                  ["⚡", "Emissão e teste com você", "Liberada a emissão, a gente instala e testa o certificado para conferir que está tudo certo."],
                  ["🤝", "Sem intermediários", "Fale direto com a AR que vai atender você, do pedido ao certificado funcionando."],
                ].map(([icone, titulo, texto]) => (
                  <div key={titulo} className="bg-purple-50/60 p-5 rounded-xl border border-purple-100">
                    <div className="text-2xl mb-2">{icone}</div>
                    <h3 className="font-bold text-[#1e3a5f] mb-1">{titulo}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PARA QUE SERVE */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Para que serve o Certificado Digital?</h2>
            <p className="text-slate-600 mb-14 max-w-2xl mx-auto">
              É a sua identidade no mundo digital. Com ele, você assina e acessa serviços com a mesma validade jurídica
              de uma assinatura de próprio punho.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                ["🧾", "Emitir notas fiscais", "Obrigatório para emitir NF-e e NFC-e. Sem certificado válido, o sistema da loja para de faturar."],
                ["🏛️", "Receita Federal e e-CAC", "Acesse declarações, parcelamentos, situação fiscal e procurações eletrônicas."],
                ["👷", "eSocial, FGTS e folha", "Envie as obrigações trabalhistas e acesse o FGTS Digital e a Conectividade Social."],
                ["✍️", "Assinar documentos", "Assine contratos, procurações e PDFs com validade jurídica, de onde estiver."],
                ["⚖️", "Processos e licitações", "Acesse sistemas do Judiciário e participe de pregões e licitações eletrônicas."],
                ["🏦", "Bancos e cartórios", "Use em serviços bancários, registros e demais sistemas que exigem identificação ICP-Brasil."],
              ].map(([icone, titulo, texto]) => (
                <div key={titulo} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mb-3">{icone}</div>
                  <h3 className="font-bold text-[#1e3a5f] mb-2">{titulo}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TIPOS DE CERTIFICADO */}
        <section id="tipos" className="py-20 bg-slate-100 border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Qual certificado você precisa?</h2>
              <p className="text-slate-600 mb-14 max-w-2xl mx-auto">
                Não sabe qual escolher? Conte para a gente como vai usar e indicamos o modelo ideal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* e-CNPJ */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-purple-200 relative">
                <span className="absolute -top-3 left-8 bg-purple-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Para empresas
                </span>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-2">e-CNPJ</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  O certificado da sua empresa. Indispensável para emitir nota fiscal, cumprir as obrigações acessórias
                  e representar a empresa nos órgãos públicos.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-8">
                  {["Emissão de NF-e e NFC-e", "SPED, eSocial e DCTFWeb", "e-CAC da empresa", "MEI, ME, EPP e demais portes"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={WHATSAPP_CERTIFICADO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors"
                >
                  Emitir e-CNPJ
                </a>
              </div>

              {/* e-CPF */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 relative">
                <span className="absolute -top-3 left-8 bg-[#1e3a5f] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Para pessoas
                </span>
                <h3 className="text-2xl font-bold text-[#1e3a5f] mb-2">e-CPF</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  O certificado da pessoa física. Ideal para profissionais liberais, contadores, advogados, produtores
                  rurais e quem precisa assinar documentos digitalmente.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-8">
                  {["Assinatura digital de documentos", "Imposto de Renda e e-CAC", "Sistemas do Judiciário", "Produtor rural e profissionais liberais"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={WHATSAPP_CERTIFICADO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-[#1e3a5f] text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors"
                >
                  Emitir e-CPF
                </a>
              </div>
            </div>

            {/* A1 x A3 */}
            <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">Modelo A1 — arquivo no computador</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Instalado direto no computador ou no servidor do sistema. É o mais prático para quem emite nota
                  fiscal todos os dias, porque o sistema usa o certificado sem precisar de nenhum dispositivo conectado.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a5f] mb-2">Modelo A3 — token ou cartão</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Fica guardado em um dispositivo físico que você leva com você. Indicado para quem quer usar o
                  certificado em mais de um computador ou prefere mantê-lo fora da máquina.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMO EMITIR */}
        <section id="como-emitir" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Como emitir com a Otimizzi</h2>
            <p className="text-slate-600 mb-14 max-w-2xl mx-auto">
              Um processo simples, feito do começo ao fim pela nossa própria AR.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
              {[
                ["1", "Chame no WhatsApp", "Conte se é e-CPF ou e-CNPJ e para que vai usar. Indicamos o modelo certo para você."],
                ["2", "Separe os documentos", "Enviamos a lista exata do que levar. A gente confere tudo antes, para não haver retrabalho."],
                ["3", "Validação presencial", "Nosso agente de registro confirma a sua identidade com biometria, na loja ou na sua empresa."],
                ["4", "Emissão e instalação", "Emitimos, instalamos e testamos o certificado no seu computador ou no sistema da sua loja."],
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
            <a
              href={WHATSAPP_CERTIFICADO}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 bg-purple-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition-colors shadow-md inline-block"
            >
              Começar pelo WhatsApp
            </a>
          </div>
        </section>

        {/* COMBO CERTIFICADO + SISTEMA */}
        <section className="py-20 bg-gradient-to-br from-purple-700 to-[#1e3a5f] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            <div className="md:col-span-2">
              <span className="text-[#f5a623] font-bold text-xs uppercase tracking-widest">Tudo num lugar só</span>
              <h2 className="text-3xl font-extrabold mt-2 mb-4">Certificado + Sistema de Automação Comercial</h2>
              <p className="text-purple-100 leading-relaxed">
                Vai começar a emitir nota fiscal? Como AR credenciada e empresa de automação, a Otimizzi entrega o e-CNPJ e o sistema de PDV com NFC-e e NF-e já
                configurados juntos. Um só atendimento, sem ficar no meio entre o emissor do certificado e a empresa
                do sistema.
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
                href="/automacao"
                className="border border-white/30 px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors text-center"
              >
                Conhecer o sistema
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
                ["O que é uma Autoridade de Registro (AR)?", "É a entidade credenciada na ICP-Brasil responsável por validar presencialmente a identidade de quem solicita o certificado e encaminhar a emissão à Autoridade Certificadora. A Otimizzi é AR credenciada no ITI e vinculada à AC VALID."],
                ["Vocês atendem na minha empresa?", "Sim. Além do atendimento na nossa loja, em Cruz - CE, fazemos a validação externa: o nosso agente de registro vai até a sua casa ou escritório. Combine pelo WhatsApp."],
                ["Qual a diferença entre e-CPF e e-CNPJ?", "O e-CPF identifica uma pessoa física; o e-CNPJ identifica uma empresa. Para emitir nota fiscal em nome da empresa, o certificado necessário é o e-CNPJ."],
                ["Quais documentos preciso levar?", "Em geral, documento oficial com foto e CPF do titular e, para o e-CNPJ, os documentos de constituição da empresa. Como a lista varia conforme o caso, enviamos a relação exata no atendimento pelo WhatsApp."],
                ["Qual a validade do certificado?", "Depende do modelo escolhido. O A1 costuma ter validade de 1 ano; o A3 permite prazos maiores. Explicamos as opções disponíveis na hora de emitir."],
                ["Meu certificado venceu. E agora?", "Com o certificado vencido, o sistema deixa de emitir notas e você perde o acesso aos serviços que dependem dele. Fale com a gente para emitir um novo o quanto antes — e, da próxima vez, renove antes do vencimento."],
                ["Vocês instalam o certificado no meu sistema?", "Sim. Ajudamos a instalar e configurar o certificado no computador e no sistema de emissão de notas da sua empresa."],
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
            <h2 className="text-3xl font-extrabold text-[#1e3a5f] mb-6">Emita seu Certificado Digital direto com a AR</h2>
            <p className="text-lg text-slate-600 mb-10">
              Atendimento pelo WhatsApp, na sua empresa ou na nossa loja: Rua 6 de Abril, 466, Loja 08 — Centro, Cruz - CE.
            </p>
            <a
              href={WHATSAPP_CERTIFICADO}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-purple-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition-colors shadow-md inline-block"
            >
              Falar com Certificados: (88) 9 9997-4367
            </a>
          </div>
        </section>
      </main>

      {/* BOTÃO FLUTUANTE DO WHATSAPP */}
      <a
        href={WHATSAPP_CERTIFICADO}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp sobre Certificado Digital"
        className="fixed bottom-5 right-5 z-50 bg-green-500 text-white rounded-full p-4 shadow-xl hover:bg-green-600 hover:scale-105 transition-all"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* FOOTER SIMPLIFICADO */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900 text-center text-xs">
        <p className="mb-3 space-x-4">
          <a href="/dpn.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5a623] transition-colors">Declaração de Práticas de Negócios (DPN)</a>
          <a href="/dpc-ac-validv5.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5a623] transition-colors">DPC - AC VALID V5</a>
        </p>
        <p className="mb-3 text-slate-500">AR Otimizzi — Autoridade de Registro credenciada no ITI, vinculada à AC VALID (ICP-Brasil).</p>
        <p>&copy; {new Date().getFullYear()} Otimizzi Certificados Digitais. Todos os direitos reservados.</p>
        <p className="mt-2 text-slate-600 font-mono">CNPJ: 32.381.563/0001-63 | Cruz - CE</p>
      </footer>

    </div>
  );
}
