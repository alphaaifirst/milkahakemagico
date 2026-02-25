export interface Product {
    id: string;
    nome: string;
    categoria: string;
    descricao: string;
    preco_base: number;          // Preço numérico
    preco_display: string;       // Formato de exibição
    preco: string;               // DEPRECATED: manter para compatibilidade
    url_imagem: string;
    disponivel: boolean;
    tamanhos?: { id: string; nome: string; preco: number }[];
}

export interface Order {
    id?: string;
    cliente: {
        nome: string;
        telefone: string;
        email?: string;
    };
    itens: {
        produto_id: string;
        nome: string;
        quantidade: number;
        preco_unitario: number;
        observacao?: string;
    }[];
    tipo_entrega: 'delivery' | 'retirada';
    endereco?: {
        rua: string;
        numero: string;
        bairro: string;
        cidade: string;
        cep: string;
    };
    pagamento: {
        forma: 'pix' | 'cartao' | 'dinheiro';
        valor_total: number;
        taxa_entrega: number;
    };
    status: 'recebido' | 'preparando' | 'saiu_para_entrega' | 'entregue';
}

class GlowPOSService {
    private useMock: boolean = true;

    async getProducts(): Promise<Product[]> {
        if (this.useMock) {
            // Usa o menu normalizado
            const { NORMALIZED_MENU } = await import('@/src/utils/menu-normalizer');
            return NORMALIZED_MENU.map(p => ({
                ...p,
                preco: p.preco_display  // Compatibilidade com campo antigo
            }));
        }

        // Implementação real viria aqui
        throw new Error('API não configurada');
    }

    async createOrder(order: Order): Promise<{ id: string; status: string }> {
        if (this.useMock) {
            console.log('Mock Order Created:', order);
            return {
                id: `PED_${Math.floor(Math.random() * 10000)}`,
                status: 'recebido'
            };
        }
        throw new Error('API não configurada');
    }

    /**
     * Busca produtos por query ou categoria
     */
    async searchProducts(params: { query?: string; categoria?: string; limite?: number }): Promise<Product[]> {
        if (this.useMock) {
            const { searchProducts, getProductsByCategory, NORMALIZED_MENU } = await import('@/src/utils/menu-normalizer');

            let results = [];

            if (params.query) {
                results = searchProducts(params.query);
            } else if (params.categoria) {
                results = getProductsByCategory(params.categoria);
            } else {
                results = NORMALIZED_MENU;
            }

            // Limitar resultados se especificado
            if (params.limite && params.limite > 0) {
                results = results.slice(0, params.limite);
            }

            // Converter para formato Product
            return results.map(p => ({
                ...p,
                preco: p.preco_display
            }));
        }
        throw new Error('API não configurada');
    }

    /**
     * Busca detalhes de um produto específico por ID
     */
    async getProductDetails(productId: string): Promise<Product | null> {
        if (this.useMock) {
            const { getProductById } = await import('@/src/utils/menu-normalizer');
            const product = getProductById(productId);

            if (!product) {
                return null;
            }

            return {
                ...product,
                preco: product.preco_display
            };
        }
        throw new Error('API não configurada');
    }

    /**
     * Busca produtos de uma categoria específica
     */
    async getProductsByCategory(categoria: string): Promise<Product[]> {
        if (this.useMock) {
            const { getProductsByCategory } = await import('@/src/utils/menu-normalizer');
            const products = getProductsByCategory(categoria);

            return products.map(p => ({
                ...p,
                preco: p.preco_display
            }));
        }
        throw new Error('API não configurada');
    }

    /**
     * Retorna todas as categorias disponíveis
     */
    async getCategories(): Promise<string[]> {
        if (this.useMock) {
            const { getCategories } = await import('@/src/utils/menu-normalizer');
            return getCategories();
        }
        throw new Error('API não configurada');
    }

    /**
     * Verifica disponibilidade de um produto
     */
    async checkProductAvailability(productId: string): Promise<boolean> {
        if (this.useMock) {
            const { getProductById } = await import('@/src/utils/menu-normalizer');
            const product = getProductById(productId);
            return product?.disponivel || false;
        }
        throw new Error('API não configurada');
    }
}

export const glowPOSService = new GlowPOSService();
