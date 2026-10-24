import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Suporte | Otimizzi PDV",
  description: "Ajuda e contato do aplicativo Otimizzi PDV.",
};

export default function Suporte() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-[#1e3a5f]">Otimizzi</Link>
          <a href="/privacidade" className="text-sm font-semibold text-[#1e3a5f] hover:text-[#f5a623]">Privacidade</a>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-slate-700 leading-relaxed">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">Suporte do Otimizzi PDV</h1>
          <p className="mt-4">
            O Otimizzi PDV é o aplicativo do sistema de automação comercial da Otimizzi. Ele é usado pelas lojas
            que têm o sistema: vender com NFC-e e NF-e, consultar preço e estoque, conferir o estoque com a loja
            aberta, cadastrar produtos e acompanhar o dia da loja.
          </p>
        </div>
        <section>
          <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">Fale com a gente</h2>
          <p>
            WhatsApp: <a className="text-[#1e3a5f] underline" href="https://wa.me/5588999974367">(88) 99997-4367</a>
            <br />
            E-mail: <a className="text-[#1e3a5f] underline" href="mailto:alexandrealbano@me.com">alexandrealbano@me.com</a>
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">Primeiros passos</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Na retaguarda do sistema, em Empresas, crie um terminal para o iPhone e emita a credencial.</li>
            <li>No aplicativo, toque em &quot;Ler QR Code de pareamento&quot; e leia o QR Code da credencial.</li>
            <li>Escolha o operador e digite o PIN.</li>
          </ol>
          <p className="mt-3">
            Para conhecer sem ter o sistema, toque em &quot;Experimentar sem servidor&quot;: abre uma loja de
            demonstração no próprio iPhone (PIN 1234), sem emitir nem cobrar nada.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">Privacidade</h2>
          <p>
            Veja como os dados são tratados na <a className="text-[#1e3a5f] underline" href="/privacidade">Política de Privacidade</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
