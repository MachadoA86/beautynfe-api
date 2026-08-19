const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const app = express();
app.use(cors());
app.use(express.json());

// Configuração da Documentação do Swagger
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'BeautyNFe API',
      version: '1.0.0',
      description: 'API de Emissão de Notas Fiscais e Gestão para Salão de Beleza',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor Local',
      },
    ],
  },
  apis: ['./server.js'], // Indica que as anotações estão no próprio server.js
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Banco de dados simulado em memória
let clientes = [];
let servicos = [
  { id: 1, nome: "Corte de Cabelo", preco: 50.00 },
  { id: 2, nome: "Escova / Penteado", preco: 60.00 }
];

/**
 * @swagger
 * /:
 *   get:
 *     summary: Rota inicial de verificação da API
 *     responses:
 *       200:
 *         description: Retorna mensagem de status do servidor
 */
app.get('/', (req, res) => {
  res.json({ mensagem: "API BeautyNFe rodando com sucesso!" });
});

/**
 * @swagger
 * /api/v1/servicos:
 *   get:
 *     summary: Retorna a lista de serviços do salão
 *     responses:
 *       200:
 *         description: Lista de serviços disponíveis
 */
app.get('/api/v1/servicos', (req, res) => {
  res.json(servicos);
});

/**
 * @swagger
 * /api/v1/clientes:
 *   post:
 *     summary: Cadastra um novo cliente
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Maria Silva
 *               cpf:
 *                 type: string
 *                 example: "12345678900"
 *               telefone:
 *                 type: string
 *                 example: "51999999999"
 *     responses:
 *       201:
 *         description: Cliente cadastrado com sucesso
 * 
 * 
 */
app.post('/api/v1/clientes', (req, res) => {
  const { nome, cpf, telefone } = req.body;
  const novoCliente = { id: clientes.length + 1, nome, cpf, telefone };
  clientes.push(novoCliente);
  res.status(201).json(novoCliente);
});

/**
 * @swagger
 * /api/v1/clientes:
 *   get:
 *     summary: Retorna a lista de todos os clientes cadastrados
 *     description: Retorna um array contendo os clientes armazenados no sistema.
 *     responses:
 *       200:
 *         description: Lista de clientes retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   nome:
 *                     type: string
 *                     example: Maria de Souza Silva
 *                   cpf:
 *                     type: string
 *                     example: "12345678900"
 *                   telefone:
 *                     type: string
 *                     example: "51999999999"
 */

app.get('/api/v1/clientes', (req, res) => {
  res.json(clientes);
});


app.listen(3000, () => {
  console.log('🚀 Servidor BeautyNFe rodando em http://localhost:3000');
  console.log('📑 Documentação Swagger disponível em http://localhost:3000/api-docs');
});