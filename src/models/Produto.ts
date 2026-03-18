export interface Produto {
    id?: number;
    nome: string;
    preco: number;
    descricao: string;
    categoria: string;
    estoque: number;
    tamanho: string;
    cor: string;
    marca: string;
    sku: string;
    estoque_min: number;
    valor_custo: number;
    valor_venda: number;
    margem: number;
    id_fornecedor: number;
    id_funcionario: number;
    id_categoria: number
}