export type Category =
  | "promocoes"
  | "perfumes"
  | "bodysplash"
  | "desodorantes"
  | "cremes"
  | "cabelos"
  | "cosmeticos"
  | "kits"
  | "celulares"
  | "relogios"
  | "diversos";
export type Gender =
  | "masculino"
  | "feminino"
  | "unissex"
  | "tradicionais"
  | "smartwatches";
export type Climate = "calor" | "frio" | "versatil";

export const climateLabel: Record<Climate, string> = {
  calor: "Calor",
  frio: "Frio",
  versatil: "Versátil",
};

export type FilterId =
  | "all"
  | "promocoes"
  | "perfumes"
  | "perfumes-masculino"
  | "perfumes-feminino"
  | "perfumes-unissex"
  | "bodysplash"
  | "bodysplash-masculino"
  | "bodysplash-feminino"
  | "bodysplash-unissex"
  | "desodorantes"
  | "desodorantes-masculino"
  | "desodorantes-feminino"
  | "desodorantes-unissex"
  | "cremes"
  | "cremes-masculino"
  | "cremes-feminino"
  | "cabelos"
  | "cosmeticos"
  | "kits"
  | "kits-masculino"
  | "kits-feminino"
  | "kits-unissex"
  | "celulares"
  | "relogios"
  | "relogios-tradicionais"
  | "relogios-smartwatches"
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
  categories?: Category[];
  gender?: Gender;
  notes?: FragranceNotes;
  climate?: Climate;
  soldOut?: boolean;
  price?: number;
  compareAtPrice?: number;
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export interface FilterGroup {
  id: FilterId;
  label: string;
  children?: { id: FilterId; label: string }[];
}

export const filterGroups: FilterGroup[] = [
  { id: "promocoes", label: "Promoções" },
  { id: "all", label: "Todos" },
  {
    id: "perfumes",
    label: "Perfumes",
    children: [
      { id: "perfumes-masculino", label: "Masculino" },
      { id: "perfumes-feminino", label: "Feminino" },
      { id: "perfumes-unissex", label: "Unissex" },
    ],
  },
  {
    id: "kits",
    label: "Kits",
    children: [
      { id: "kits-masculino", label: "Masculino" },
      { id: "kits-feminino", label: "Feminino" },
      { id: "kits-unissex", label: "Unissex" },
    ],
  },
  {
    id: "bodysplash",
    label: "Body Splashes",
    children: [
      { id: "bodysplash-masculino", label: "Masculino" },
      { id: "bodysplash-feminino", label: "Feminino" },
      { id: "bodysplash-unissex", label: "Unissex" },
    ],
  },
  {
    id: "desodorantes",
    label: "Desodorantes",
    children: [
      { id: "desodorantes-masculino", label: "Masculino" },
      { id: "desodorantes-feminino", label: "Feminino" },
      { id: "desodorantes-unissex", label: "Unissex" },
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
  { id: "cabelos", label: "Cabelos" },
  { id: "cosmeticos", label: "Demais cosméticos" },
  { id: "celulares", label: "Celulares" },
  {
    id: "relogios",
    label: "Relógios",
    children: [
      { id: "relogios-tradicionais", label: "Tradicionais" },
      { id: "relogios-smartwatches", label: "Smartwatches" },
    ],
  },
  { id: "diversos", label: "Itens diversos" },
];

export const productCategories = (product: Product): Category[] =>
  Array.from(new Set([product.category, ...(product.categories ?? [])]));

export const matchesFilter = (product: Product, filter: FilterId) => {
  if (filter === "all") return true;
  const [category, gender] = filter.split("-") as [Category, Gender | undefined];
  if (!productCategories(product).includes(category)) return false;
  if (gender) return product.gender === gender || product.gender === "unissex";
  return true;
};

export const categoryLabel: Record<Category, string> = {
  promocoes: "Promoção",
  perfumes: "Perfume",
  bodysplash: "Body Splash",
  desodorantes: "Desodorante",
  cremes: "Creme",
  cabelos: "Cabelos",
  cosmeticos: "Cosmético",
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
