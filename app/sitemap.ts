import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://otimizzi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/automacao", "/certificado-digital", "/energia-solar", "/suporte", "/privacidade"].map((rota) => ({
    url: `${base}${rota}`,
    changeFrequency: "monthly",
    priority: rota === "" ? 1 : 0.7,
  }));
}
