# CodeLab — Frontend

Interface web do **CodeLab**, plataforma acadêmica de apoio ao ensino e à avaliação automatizada de programação em C.

## Tecnologias

- **React 19** + **Vite**
- **Material UI (MUI)** e **Emotion**
- **React Router DOM**
- **Axios** (cliente HTTP)
- **Recharts** (visualizações de progresso e desempenho)

## Pré-requisitos

- **Node.js** (v20+ recomendado) e **npm**
- Backend do CodeLab em execução (por padrão em `http://localhost:8000`)

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de exemplo de variáveis de ambiente e ajuste se necessário:

```bash
cp .env.example .env
```

Variável utilizada:

| Variável | Descrição | Padrão |
| --- | --- | --- |
| `VITE_API_URL` | URL base da API do backend | `http://localhost:8000` |

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento (Vite) |
| `npm test` | Executa os testes unitários (`node --test src/**/*.test.mjs`) |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Pré-visualiza localmente o build gerado em `dist/` |
| `npm run lint` | Executa a verificação ESLint no código |

## Estrutura do projeto

```text
src/
├── app/
│   └── App.jsx          # Provedores globais e definição de rotas
├── features/
│   ├── atividades/      # Criação, gestão e visualização de atividades
│   ├── auth/            # Autenticação e gestão de professores (admin)
│   ├── dashboard/       # Painéis, alunos e resultados por turma
│   ├── funcoes/         # Biblioteca de funções e casos de teste em C
│   ├── landing/         # Página inicial pública
│   ├── sandbox/         # Ambiente livre de execução (playground)
│   ├── submissoes/      # Submissão de código e detalhes de avaliação
│   └── turmas/          # Seleção e gestão de turmas
├── shared/
│   ├── api/             # Cliente Axios e tratamento base de requisições
│   ├── components/      # Layout, sidebar, proteção de rotas e utilitários
│   ├── hooks/           # Hooks compartilhados (ex.: snackbar)
│   └── theme/           # Configuração de tema MUI
└── main.jsx
```
