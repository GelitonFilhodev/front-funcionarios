# RH - Terabits
 
Frontend em Next.js para gerenciamento de funcionários, consumindo a API [api-funcionarios](https://github.com/GelitonFilhodev/api-funcionarios). Desenvolvido durante o curso de DevOps.
 
## Visão geral
 
Interface web para cadastrar e listar funcionários, com formulário de cadastro e um painel em cards exibindo nome, cargo e salário.
 
**Stack:** Next.js, TypeScript, Tailwind CSS, Axios.
 
Observações do código:
 
- `app/page.tsx`: página inicial com cabeçalho e mensagem de boas-vindas.
- `app/Cadastro/page.tsx`: página de cadastro, renderiza o componente `FormFuncionario`.
- `app/components/FormFuncionario.tsx`: formulário controlado (nome, cargo, salário) que envia `POST /funcionarios` para a API.
- `app/Funcionario/page.jsx`: lista os funcionários cadastrados via `GET /funcionarios`, exibidos em cards responsivos.
- `app/components/Header.tsx`: navegação entre as páginas de Cadastro e Funcionário.
- `app/services/api.ts`: instância do Axios apontando para a API (`http://localhost:3002`).
## Requisitos
 
- Node.js >= 16
- A [api-funcionarios](https://github.com/GelitonFilhodev/api-funcionarios) rodando localmente na porta `3002` (ou ajuste a `baseURL` em `services/api.ts`)
## Como executar (local)
 
1. Clone o repositório:
```bash
   git clone https://github.com/GelitonFilhodev/front-funcionarios.git
   cd front-funcionarios
```
2. Instale as dependências:
```bash
   npm install
```
3. Certifique-se de que a `api-funcionarios` está rodando em `http://localhost:3002`.
4. Inicie o servidor de desenvolvimento:
```bash
   npm run dev
```
5. Acesse `http://localhost:3000`.
## Páginas
 
| Rota | Descrição |
|---|---|
| `/` | Página inicial com boas-vindas |
| `/Cadastro` | Formulário de cadastro de funcionário |
| `/Funcionario` | Listagem de funcionários cadastrados |
 
## Estrutura do projeto
 
```
app/
├── components/
│   ├── FormFuncionario.tsx
│   └── Header.tsx
├── services/
│   └── api.ts
├── Cadastro/
│   └── page.tsx
├── Funcionario/
│   └── page.jsx
└── page.tsx
```
 
## Melhorias futuras
 
- Tornar a `baseURL` da API configurável via variável de ambiente (`.env`), em vez de hardcoded
- Validação de formulário (campos obrigatórios, formato do salário)
- Feedback visual (loading, toast) em vez de `alert()`
- Edição e remoção de funcionários na listagem
 
