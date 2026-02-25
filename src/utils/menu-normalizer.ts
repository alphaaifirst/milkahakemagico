/**
 * Menu Normalizer - Transforma MENU_DATA em estrutura otimizada para A2UI
 *
 * Responsável por:
 * - Gerar IDs únicos para cada produto
 * - Converter preços de string para number
 * - Adicionar tamanhos para produtos variáveis
 * - Criar índice Map para busca O(1)
 */

import { MENU_DATA } from "@/src/data/menu";

/**
 * Interface de produto normalizado com tipos otimizados
 */
export interface NormalizedProduct {
  id: string;                  // ID único gerado (ex: "milk-shakes-magicos-ovomaltine")
  nome: string;
  categoria: string;
  descricao: string;
  preco_base: number;          // Preço convertido para número
  preco_display: string;       // Formato original para exibição
  url_imagem: string;
  disponivel: boolean;
  tamanhos?: {
    id: string;                // "p", "m", "g"
    nome: string;              // "300ml", "500ml", "700ml"
    preco: number;
  }[];
}

/**
 * Gera ID único e consistente para um produto
 * Ex: "Milk Shake Mágico de Ovomaltine" + "Milk Shakes Mágicos"
 *     -> "milk-shakes-magicos-milk-shake-magico-de-ovomaltine"
 */
function generateProductId(nome: string, categoria: string): string {
  const normalized = `${categoria}-${nome}`
    .toLowerCase()
    .normalize("NFD")                          // Normaliza acentos
    .replace(/[\u0300-\u036f]/g, "")          // Remove diacríticos
    .replace(/[^\w\s-]/g, "")                 // Remove caracteres especiais
    .replace(/\s+/g, "-")                      // Substitui espaços por hífens
    .replace(/-+/g, "-")                       // Remove hífens duplicados
    .trim();

  return normalized;
}

/**
 * Extrai preço numérico de uma string
 * Ex: "R$ 15,00" -> 15.00
 * Ex: "A partir de R$ 15,00" -> 15.00
 */
function extractPrice(precoString: string): number {
  // Busca por padrão: R$ seguido de número com vírgula
  const match = precoString.match(/R\$\s*([\d]+),?(\d{2})?/);

  if (match) {
    const reais = match[1];
    const centavos = match[2] || "00";
    return parseFloat(`${reais}.${centavos}`);
  }

  // Fallback: tenta extrair qualquer número
  const numberMatch = precoString.match(/([\d]+)[,.]?(\d{2})?/);
  if (numberMatch) {
    const reais = numberMatch[1];
    const centavos = numberMatch[2] || "00";
    return parseFloat(`${reais}.${centavos}`);
  }

  console.warn(`Não foi possível extrair preço de: "${precoString}"`);
  return 0;
}

/**
 * Categorias que tipicamente têm tamanhos variáveis
 */
const CATEGORIAS_COM_TAMANHOS = [
  "Milk Shakes Mágicos",
  "Milk Shakes Enfeitiçados",
  "Famosinho",
  "Pipoca Caramelizada",
  "Açai Monte do Seu Jeito"
];

/**
 * Adiciona tamanhos automaticamente para produtos aplicáveis
 */
function addSizesIfApplicable(produto: NormalizedProduct): NormalizedProduct {
  // Verifica se a categoria suporta tamanhos
  const temTamanhos = CATEGORIAS_COM_TAMANHOS.includes(produto.categoria);

  // Verifica se o preço é "A partir de" (indicador de tamanhos variáveis)
  const precoVariavel = produto.preco_display.toLowerCase().includes("a partir de");

  if (temTamanhos && precoVariavel) {
    return {
      ...produto,
      tamanhos: [
        {
          id: "p",
          nome: "300ml",
          preco: produto.preco_base
        },
        {
          id: "m",
          nome: "500ml",
          preco: produto.preco_base + 5
        },
        {
          id: "g",
          nome: "700ml",
          preco: produto.preco_base + 10
        }
      ]
    };
  }

  return produto;
}

/**
 * Menu normalizado - gerado uma vez na importação
 */
export const NORMALIZED_MENU: NormalizedProduct[] = MENU_DATA.map(item => {
  const base: NormalizedProduct = {
    id: generateProductId(item.nome, item.categoria),
    nome: item.nome,
    categoria: item.categoria,
    descricao: item.descricao,
    preco_base: extractPrice(item.preco),
    preco_display: item.preco,
    url_imagem: item.url_imagem,
    disponivel: true // Todos disponíveis por padrão no mock
  };

  return addSizesIfApplicable(base);
});

/**
 * Índice Map para busca O(1) por ID
 */
export const PRODUCT_INDEX = new Map<string, NormalizedProduct>(
  NORMALIZED_MENU.map(p => [p.id, p])
);

/**
 * Busca produto por ID
 *
 * @param id - ID do produto
 * @returns Produto encontrado ou undefined
 */
export function getProductById(id: string): NormalizedProduct | undefined {
  return PRODUCT_INDEX.get(id);
}

/**
 * Busca produtos por query (nome, descrição ou categoria)
 *
 * @param query - Termo de busca
 * @returns Array de produtos que correspondem à busca
 */
export function searchProducts(query: string): NormalizedProduct[] {
  const lowerQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return NORMALIZED_MENU.filter(p => {
    const nome = p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const categoria = p.categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const descricao = p.descricao.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    return nome.includes(lowerQuery) ||
           categoria.includes(lowerQuery) ||
           descricao.includes(lowerQuery);
  });
}

/**
 * Busca produtos por categoria exata
 *
 * @param categoria - Nome da categoria
 * @returns Array de produtos da categoria
 */
export function getProductsByCategory(categoria: string): NormalizedProduct[] {
  const lowerCategoria = categoria.toLowerCase();

  return NORMALIZED_MENU.filter(p =>
    p.categoria.toLowerCase() === lowerCategoria
  );
}

/**
 * Retorna todas as categorias disponíveis (sem duplicatas)
 *
 * @returns Array de categorias únicas
 */
export function getCategories(): string[] {
  const categories = new Set(NORMALIZED_MENU.map(p => p.categoria));
  return Array.from(categories).sort();
}

/**
 * Retorna produtos em destaque
 *
 * @returns Array de produtos da categoria "Produtos em Destaque"
 */
export function getFeaturedProducts(): NormalizedProduct[] {
  return getProductsByCategory("Produtos em Destaque");
}

/**
 * Estatísticas do menu (útil para debugging)
 */
export const MENU_STATS = {
  totalProducts: NORMALIZED_MENU.length,
  totalCategories: getCategories().length,
  productsWithSizes: NORMALIZED_MENU.filter(p => p.tamanhos && p.tamanhos.length > 0).length,
  priceRange: {
    min: Math.min(...NORMALIZED_MENU.map(p => p.preco_base)),
    max: Math.max(...NORMALIZED_MENU.map(p => p.preco_base))
  }
};

// Log de inicialização (apenas em desenvolvimento)
if (process.env.NODE_ENV === "development") {
  console.log("[MenuNormalizer] Inicializado com sucesso");
  console.log(`[MenuNormalizer] Total de produtos: ${MENU_STATS.totalProducts}`);
  console.log(`[MenuNormalizer] Categorias: ${MENU_STATS.totalCategories}`);
  console.log(`[MenuNormalizer] Produtos com tamanhos: ${MENU_STATS.productsWithSizes}`);
  console.log(`[MenuNormalizer] Faixa de preço: R$ ${MENU_STATS.priceRange.min.toFixed(2)} - R$ ${MENU_STATS.priceRange.max.toFixed(2)}`);
}
