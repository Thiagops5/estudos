import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { iniciarBanco } from './initDb.js';
import Product from './models/product.model.js';

await iniciarBanco();

const server = new McpServer({ name: 'loja-sqlite', version: '1.0.0' });

// funções auxiliares para montar as respostas
const texto = (t) => ({ content: [{ type: 'text', text: t }] });
const erro  = (t) => ({ isError: true, content: [{ type: 'text', text: t }] });

server.registerTool(
  'listar_produtos',
  {
    title: 'Listar produtos',
    description: 'Lista os produtos da loja, opcionalmente filtrando por categoria',
    inputSchema: {
      categoria: z.string().optional().describe('Ex.: periféricos'),
    },
  },
  async ({ categoria }) => {
    const produtos = await Product.findAll({
      where: categoria ? { category: categoria } : {},
      raw: true, // devolve objetos simples, prontos para JSON
    });
    return texto(JSON.stringify(produtos, null, 2));
  }
);

server.registerTool(
  'cadastrar_produto',
  {
    title: 'Cadastrar produto',
    description: 'Insere um novo produto na tabela produtos',
    inputSchema: {
      name: z.string().min(2),
      price: z.number().positive(),
      stock: z.number().int().min(0).default(0),
      category: z.string().min(1),
    },
  },
  async (dados) => {
    try {
      const produto = await Product.create(dados);
      return texto(`Produto "${produto.name}" cadastrado com id ${produto.id}`);
    } catch (err) {
      return erro(`Erro ao cadastrar produto: ${err.message}`);
    }
  }
);



const transport = new StdioServerTransport();
await server.connect(transport);
console.error('Servidor MCP loja-sqlite rodando via stdio'); 