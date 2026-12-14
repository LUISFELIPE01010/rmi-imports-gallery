import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CreditCard, Search, Truck, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollCue } from "@/components/ScrollCue";
import { ProductCard } from "@/components/ProductCard";
import {
  filterGroups,
  matchesFilter,
  productCategories,
  products,
  WHATSAPP_NUMBER,
  type FilterId,
  type Product,
} from "@/data/products";
import { compareProductNames, fetchPublishedProducts } from "@/lib/catalog";

const OG_IMAGE =
  "https://www.rmiimports.com.br/og-image.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.rmiimports.com.br/" }],
    meta: [
      { title: "RMI Imports · Loja de Importados" },
      {
        name: "description",
        content:
          "Catálogo RMI Imports: perfumes importados, bodysplash, cremes e eletrônicos selecionados. Consulte pelo WhatsApp.",
      },
      { property: "og:title", content: "RMI Imports · Loja de Importados" },
      {
        property: "og:description",
        content: "Perfumes, bodysplash, cremes e eletrônicos importados com exclusividade.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: "https://www.rmiimports.com.br/" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "RMI Imports · Loja de Importados" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RMI Imports · Loja de Importados" },
      {
        name: "twitter:description",
        content: "Perfumes, bodysplash, cremes e eletrônicos importados com exclusividade.",
      },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "RMI Imports · Loja de Importados" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Store",
          name: "RMI Imports",
          description:
            "Loja de importados: perfumes, bodysplash, cremes, eletrônicos e kits.",
          areaServed: "Baixada Santista, SP",
          sameAs: ["https://www.instagram.com/rmi.imports/"],
        }),
      },
    ],
  }),
  component: Index,
});


const feedbacks = [
  {
    text: "Comprei o Baccarat Rouge e chegou perfeito. Já é a terceira vez que peço aqui!",
    author: "Maci Amorim",
    city: "Santos, SP",
  },
  {
    text: "Melhor custo benefício que achei em perfume importado. Produto original e entrega rápida.",
    author: "Wilfts7",
    city: "Cubatão, SP",
  },
  {
    text: "Atendimento nota 10 do Rafael, comprarei mais vezes",
    author: "Caroline Vieira",
    city: "São Vicente, SP",
  },
  {
    text: "Comprei um relógio de presente para meu pai. Muito bom!",
    author: "Luis Ataides",
    city: "Santos, SP",
  },
  {
    text: "Já indiquei pra todo mundo. Perfumes árabes de qualidade que você não acha em qualquer lugar.",
    author: "Dicas Ana Luisa",
    city: "São Paulo, SP",
  },
  {
    text: "O Rafael me atendeu super bem e achei o perfume certo pro meu estilo. Atendimento mt bom de verdade.",
    author: "Silva Marcos",
    city: "Cubatão, SP",
  },
  {
    text: "Recebi meu pedido em dois dias. Produto selado, original, sem enrolação. Recomendo demais!",
    author: "H. Porfirio",
    city: "São Vicente, SP",
  },
];

type SortId = "alpha" | "alpha-desc" | "price-asc" | "price-desc" | "brand";

const sortOptions: { id: SortId; label: string }[] = [
  { id: "alpha", label: "Ordem alfabética (A-Z)" },
  { id: "alpha-desc", label: "Ordem alfabética (Z-A)" },
  { id: "price-asc", label: "Menor preço" },
  { id: "price-desc", label: "Maior preço" },
  { id: "brand", label: "Marca (A-Z)" },
];

const collator = new Intl.Collator("pt-BR", { sensitivity: "base" });

function Index() {
  const [active, setActive] = useState<FilterId>("all");
  const [remote, setRemote] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("alpha");

  useEffect(() => {
    let alive = true;
    fetchPublishedProducts()
      .then((list) => {
        if (!alive) return;
        setRemote(list);
        if (list.some((p) => productCategories(p).includes("promocoes"))) setActive("promocoes");
      })
      .catch(() => undefined)
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const [fading, setFading] = useState(false);

  const change = (id: FilterId) => {
    if (id === active) return;
    setFading(true);
    window.setTimeout(() => {
      setActive(id);
      setFading(false);
    }, 180);
  };

  const parent = active.split("-")[0] as FilterId;
  const activeGroup = filterGroups.find((g) => g.id === parent);
  const catalog = remote ?? products;

  const visible = (() => {
    const term = query.trim().toLowerCase();
    const list = catalog.filter((p) => {
      if (!matchesFilter(p, active)) return false;
      if (!term) return true;
      return `${p.brand} ${p.name} ${p.description}`.toLowerCase().includes(term);
    });
    const byName = (a: Product, b: Product) => compareProductNames(a.name, b.name);
    return [...list].sort((a, b) => {
      switch (sort) {
        case "alpha-desc":
          return -byName(a, b);
        case "price-asc":
          return (a.price ?? 0) - (b.price ?? 0) || byName(a, b);
        case "price-desc":
          return (b.price ?? 0) - (a.price ?? 0) || byName(a, b);
        case "brand":
          return collator.compare(a.brand, b.brand) || byName(a, b);
        default:
          return byName(a, b);
      }
    });
  })();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />

        {/* Faixa de entrega */}
        <div className="border-y border-border bg-card">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-5 py-3.5 sm:px-8 sm:py-4">
            <Truck className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.8} />
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-foreground sm:text-xs">
              Entrega para todo o Brasil · Baixada Santista em até 1 dia útil
            </p>
          </div>
        </div>

        {/* Filtros + catálogo */}
        <div className="sticky top-[72px] z-40 border-y border-border bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 pt-3 sm:px-8">
            <label className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground"
                strokeWidth={1.6}
              />
              <span className="sr-only">Buscar produtos</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por marca, produto..."
                className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-9 text-[16px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold sm:text-[13px]"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => setQuery("")}
                  className="absolute right-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              )}
            </label>
          </div>
          <div className="mx-auto max-w-7xl overflow-x-auto px-5 py-3.5 sm:px-8 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            <div className="flex w-max gap-2 lg:w-full lg:flex-wrap lg:justify-center">

              {filterGroups.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => change(f.id)}
                  className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    parent === f.id
                      ? "border-ink bg-ink text-background"
                      : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {activeGroup?.children && (
            <div className="border-t border-border/70">
              <div className="mx-auto max-w-7xl overflow-x-auto px-5 py-2.5 sm:px-8 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex w-max items-center gap-2 lg:w-full lg:flex-wrap lg:justify-center">

                  <button
                    type="button"
                    onClick={() => change(activeGroup.id)}
                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                      active === activeGroup.id
                        ? "bg-gold/20 text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Todos
                  </button>
                  {activeGroup.children.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => change(c.id)}
                      className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                        active === c.id
                          ? "bg-gold/20 text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <section id="catalogo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold">Catálogo completo</p>
              <h2 className="display-serif mt-4 text-[clamp(2rem,4.5vw,3.2rem)] text-foreground">
                Todos os produtos
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {visible.length} itens
              </p>
              <label className="relative shrink-0">
                <span className="sr-only">Ordenar produtos</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortId)}
                  className="h-10 max-w-[46vw] rounded-full border border-border bg-card px-4 text-[16px] text-foreground outline-none transition-colors focus:border-gold sm:max-w-none sm:text-[13px]"
                >
                  {sortOptions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-3xl border border-border bg-card"
                >
                  <div className="aspect-[4/5] rounded-3xl bg-sand/60" />
                  <div className="space-y-2 p-3">
                    <div className="h-2 w-1/2 rounded bg-sand/60" />
                    <div className="h-3 w-3/4 rounded bg-sand/60" />
                  </div>
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center text-sm text-muted-foreground">
              {query.trim()
                ? `Nenhum resultado para “${query.trim()}”.`
                : "Nenhum produto disponível nesta categoria no momento."}
            </p>

          ) : (
            <div
              className={`grid grid-cols-2 items-start gap-3 transition-opacity duration-200 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 ${
                fading ? "opacity-0" : "opacity-100"
              }`}
            >
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </section>

        {/* Feedbacks */}
        <section className="overflow-hidden border-t border-border bg-sand/50 pb-16">
          <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
            <p className="eyebrow text-gold">Quem já comprou</p>
            <h2 className="display-serif mt-4 text-[clamp(1.6rem,3.5vw,2.4rem)] text-foreground">
              Feedbacks de clientes
            </h2>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-sand/50 to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-sand/50 to-transparent sm:w-16" />

            <div className="marquee-track flex w-max gap-5 px-5 sm:px-8">
              {[...feedbacks, ...feedbacks].map((f, i) => (
                <figure
                  key={`${f.author}-${i}`}
                  className="w-[300px] shrink-0 rounded-2xl border border-border bg-card p-6 shadow-soft sm:w-[360px]"
                >
                  <blockquote className="text-[13px] leading-relaxed text-muted-foreground">
                    “{f.text}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-foreground">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-background font-bold text-[10px]">
                      {f.author.charAt(0)}
                    </span>
                    <span>
                      {f.author}
                      <span className="ml-2 normal-case tracking-normal text-muted-foreground">
                        {f.city}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-ink">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow text-gold">Fale com a gente</p>
              <h2 className="display-serif mt-4 text-[clamp(2rem,4.5vw,3.2rem)] text-background">
              Trabalhamos também sob encomenda! Consulte pelo WhatsApp e faça seu pedido.
              </h2>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-gold">
                <Truck className="h-3.5 w-3.5" strokeWidth={1.8} />
                Entregamos para todo o Brasil
              </p>
              <p className="mt-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-gold">
                <CreditCard className="h-3.5 w-3.5" strokeWidth={1.8} />
                Perfumes e cosméticos parcelamos em até 3x sem juros
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, quero ajuda para encontrar um importado")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-soft"
            >
              Consultar no WhatsApp <span>→</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ScrollCue />
    </div>

  );
}
