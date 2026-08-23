export type Category =
  | "perfumes"
  | "bodysplash"
  | "desodorantes"
  | "cremes"
  | "kits"
  | "celulares"
  | "relogios"
  | "diversos";
export type Gender = "masculino" | "feminino" | "unissex";
export type Climate = "calor" | "frio" | "versatil";

export const climateLabel: Record<Climate, string> = {
  calor: "Calor",
  frio: "Frio",
  versatil: "Versátil",
};

export type FilterId =
  | "all"
  | "perfumes"
  | "perfumes-masculino"
  | "perfumes-feminino"
  | "bodysplash"
  | "bodysplash-masculino"
  | "bodysplash-feminino"
  | "desodorantes"
  | "desodorantes-masculino"
  | "desodorantes-feminino"
  | "cremes"
  | "cremes-masculino"
  | "cremes-feminino"
  | "kits"
  | "kits-unissex"
  | "celulares"
  | "relogios"
  | "diversos";

export interface FragranceNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  description: string;
  image: string;
  category: Category;
  gender?: Gender;
  notes?: FragranceNotes;
  climate?: Climate;
  soldOut?: boolean;
  price?: number;
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export interface FilterGroup {
  id: FilterId;
  label: string;
  children?: { id: FilterId; label: string }[];
}

export const filterGroups: FilterGroup[] = [
  { id: "all", label: "Todos" },
  {
    id: "perfumes",
    label: "Perfumes",
    children: [
      { id: "perfumes-masculino", label: "Masculino" },
      { id: "perfumes-feminino", label: "Feminino" },
    ],
  },
  {
    id: "bodysplash",
    label: "Body Splashes",
    children: [
      { id: "bodysplash-masculino", label: "Masculino" },
      { id: "bodysplash-feminino", label: "Feminino" },
    ],
  },
  {
    id: "desodorantes",
    label: "Desodorantes",
    children: [
      { id: "desodorantes-masculino", label: "Masculino" },
      { id: "desodorantes-feminino", label: "Feminino" },
    ],
  },
  {
    id: "cremes",
    label: "Cremes",
    children: [
      { id: "cremes-masculino", label: "Masculino" },
      { id: "cremes-feminino", label: "Feminino" },
    ],
  },
  {
    id: "kits",
    label: "Kits",
    children: [{ id: "kits-unissex", label: "Unissex" }],
  },
  { id: "celulares", label: "Celulares" },
  { id: "relogios", label: "Relógios" },
  { id: "diversos", label: "Diversos" },
];

export const matchesFilter = (product: Product, filter: FilterId) => {
  if (filter === "all") return true;
  const [category, gender] = filter.split("-") as [Category, Gender | undefined];
  if (product.category !== category) return false;
  if (gender) return product.gender === gender || product.gender === "unissex";
  return true;
};

export const categoryLabel: Record<Category, string> = {
  perfumes: "Perfume",
  bodysplash: "Body Splash",
  desodorantes: "Desodorante",
  cremes: "Creme",
  kits: "Kit",
  celulares: "Celular",
  relogios: "Relógio",
  diversos: "Diversos",
};

export const WHATSAPP_NUMBER = "5513996018936";
export const INSTAGRAM_URL = "https://www.instagram.com/rmi.imports/";

export const whatsappLink = (product: Product) => {
  const message = `Olá, tenho interesse no produto ${product.name}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const products: Product[] = [];
