# Mini Kanban - Desafio Fullstack Veritas

![Status](https://img.shields.io/badge/status-concluído-success)
![Go](https://img.shields.io/badge/Go-1.22-00ADD8?logo=go)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css)

Sistema de gerenciamento de tarefas estilo Kanban com três colunas fixas: **A Fazer**, **Em Progresso** e **Concluídas**.

Desenvolvido por **Luiza Paula Inácio** como parte do desafio técnico da Veritas Consultoria Empresarial.

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Executar](#como-executar)
- [API Endpoints](#api-endpoints)
- [Decisões Técnicas](#decisões-técnicas)
- [Limitações e Melhorias Futuras](#limitações-e-melhorias-futuras)
- [Documentação](#documentação)

---

## 🎯 Sobre o Projeto

Este projeto implementa um sistema Kanban minimalista e funcional, permitindo que usuários gerenciem suas tarefas de forma visual e intuitiva. O sistema é composto por:

- **Backend em Go**: API RESTful com armazenamento em memória
- **Frontend em React**: Interface moderna e responsiva com Tailwind CSS

---

## ✨ Funcionalidades

### CRUD Completo
- ✅ **Criar** tarefas com título e descrição opcional
- ✅ **Visualizar** todas as tarefas organizadas por status
- ✅ **Editar** título, descrição e status de tarefas existentes
- ✅ **Mover** tarefas entre colunas (A Fazer → Em Progresso → Concluídas)
- ✅ **Excluir** tarefas com confirmação

### Experiência do Usuário
- ✅ Interface responsiva (mobile, tablet, desktop)
- ✅ Feedback visual de loading durante operações
- ✅ Mensagens de erro claras
- ✅ Confirmação antes de excluir tarefas
- ✅ Contador de tarefas por coluna
- ✅ Data de criação em cada tarefa

---

## 🚀 Tecnologias Utilizadas

### Backend
- **Go 1.22**: Linguagem principal
- **net/http**: Servidor HTTP nativo
- **encoding/json**: Serialização JSON
- **github.com/google/uuid**: Geração de IDs únicos

### Frontend
- **React 18**: Biblioteca UI
- **Vite**: Build tool e dev server
- **Tailwind CSS**: Framework CSS utilitário
- **Fetch API**: Comunicação com backend

---

## 📁 Estrutura do Projeto

```
desafio-fullstack-veritas/
├── backend/
│   ├── main.go           # Servidor HTTP e configuração CORS
│   ├── handlers.go       # Handlers da API e lógica de negócio
│   ├── models.go         # Estrutura de dados e validações
│   └── go.mod            # Dependências Go
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board.jsx      # Componente principal do Kanban
│   │   │   ├── Column.jsx     # Coluna individual
│   │   │   ├── TaskCard.jsx   # Card de tarefa
│   │   │   └── TaskForm.jsx   # Formulário de criação/edição
│   │   ├── App.jsx            # Componente raiz
│   │   └── index.css          # Estilos globais + Tailwind
│   ├── package.json           # Dependências Node
│   └── vite.config.js         # Configuração Vite
├── docs/
│   └── user-flow.md           # Diagrama de fluxo do usuário
└── README.md                  # Este arquivo
```

---

## 🔧 Como Executar

### Pré-requisitos

- **Go 1.22+** instalado ([Download](https://go.dev/dl/))
- **Node.js 18+** e npm instalados ([Download](https://nodejs.org/))
- Portas **8080** (backend) e **5173** (frontend) disponíveis

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/desafio-fullstack-veritas.git
cd desafio-fullstack-veritas
```

### 2. Executar o Backend

```bash
cd backend

# Baixar dependências
go mod download

# Executar servidor
go run .
```

O servidor estará rodando em `http://localhost:8080`

**Saída esperada:**
```
2025/11/08 12:00:00 Servidor rodando na porta :8080
```

### 3. Executar o Frontend

Em outro terminal:

```bash
cd frontend

# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

**Saída esperada:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Acessar a Aplicação

Abra seu navegador e acesse: **http://localhost:5173**

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:8080
```

### Endpoints

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `GET` | `/tasks` | Lista todas as tarefas | - |
| `POST` | `/tasks` | Cria nova tarefa | `{ "title": "string", "description": "string", "status": "todo" }` |
| `PUT` | `/tasks/{id}` | Atualiza tarefa | `{ "title": "string", "description": "string", "status": "string" }` |
| `DELETE` | `/tasks/{id}` | Deleta tarefa | - |

### Exemplo de Requisição

**Criar Tarefa:**
```bash
curl -X POST http://localhost:8080/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Minha primeira tarefa",
    "description": "Descrição detalhada",
    "status": "todo"
  }'
```

**Resposta:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Minha primeira tarefa",
  "description": "Descrição detalhada",
  "status": "todo",
  "created_at": "2025-11-08T12:00:00Z",
  "updated_at": "2025-11-08T12:00:00Z"
}
```

### Status Válidos
- `todo` - A Fazer
- `in_progress` - Em Progresso
- `done` - Concluídas

---

## 💡 Decisões Técnicas

### Backend (Go)

**Por que Go?**
- Performance excelente para APIs REST
- Biblioteca padrão robusta (`net/http`)
- Concorrência nativa com goroutines
- Compilação rápida e binário único

**Arquitetura:**
- **Separação de responsabilidades**: `models.go`, `handlers.go`, `main.go`
- **Thread-safe**: Uso de `sync.RWMutex` para acesso concorrente ao armazenamento
- **Validações**: Implementadas no modelo com método `Validate()`
- **CORS**: Middleware customizado para permitir acesso do frontend
- **Armazenamento em memória**: Map com mutex para simplicidade (MVP)

**Padrões HTTP:**
- Uso de path parameters com `r.PathValue("id")` (Go 1.22+)
- Status codes apropriados (200, 201, 204, 400, 404)
- Content-Type: application/json em todas as respostas

### Frontend (React)

**Por que React + Vite?**
- Vite oferece HMR (Hot Module Replacement) instantâneo
- React é amplamente adotado e tem excelente ecossistema
- Componentes reutilizáveis facilitam manutenção

**Arquitetura de Componentes:**
```
App (gerencia estado global e API)
 └── Board (orquestra colunas e formulário)
      ├── TaskForm (criação/edição)
      └── Column (renderiza tarefas por status)
           └── TaskCard (ações individuais)
```

**Gerenciamento de Estado:**
- `useState` para estado local dos componentes
- `useEffect` para carregar dados na montagem
- Props drilling para comunicação entre componentes (suficiente para MVP)

**Tailwind CSS:**
- Desenvolvimento rápido com classes utilitárias
- Design system consistente
- Responsividade com prefixos `md:`, `lg:`
- Sem CSS customizado necessário

**UX/UI:**
- Cores distintas por coluna (cinza, azul, verde)
- Hover effects e transições suaves
- Loading spinner durante requisições
- Mensagens de erro em destaque
- Confirmação antes de ações destrutivas

---

## ⚠️ Limitações e Melhorias Futuras

### Limitações Conhecidas

1. **Persistência**: Dados são perdidos ao reiniciar o backend
2. **Autenticação**: Não há controle de usuários
3. **Validação**: Validações básicas apenas no backend
4. **Testes**: Não há testes automatizados implementados
5. **Drag and Drop**: Movimento de tarefas é via dropdown

### Melhorias Futuras

#### Curto Prazo
- [ ] Persistência em arquivo JSON
- [ ] Validação de formulários no frontend
- [ ] Drag and drop com `react-beautiful-dnd`
- [ ] Testes unitários (Go: `testing`, React: `vitest`)
- [ ] Docker Compose para facilitar execução

#### Médio Prazo
- [ ] Banco de dados (PostgreSQL/SQLite)
- [ ] Autenticação JWT
- [ ] Filtros e busca de tarefas
- [ ] Tags/categorias para tarefas
- [ ] Priorização de tarefas

#### Longo Prazo
- [ ] Multi-usuário com workspaces
- [ ] Notificações em tempo real (WebSockets)
- [ ] Histórico de alterações
- [ ] Exportação de dados (CSV, PDF)
- [ ] Temas claro/escuro

---

## 📚 Documentação

### User Flow

O fluxo completo de interação do usuário está documentado em:
- **[docs/user-flow.md](docs/user-flow.md)** - Diagrama detalhado com todas as ações possíveis

### Principais Fluxos

1. **Criar Tarefa**: Botão → Formulário → Validação → API → Atualização UI
2. **Editar Tarefa**: Botão Editar → Formulário preenchido → Salvar → API → Atualização UI
3. **Mover Tarefa**: Dropdown "Mover para" → Seleção → API → Tarefa muda de coluna
4. **Excluir Tarefa**: Botão Excluir → Confirmação → API → Tarefa removida

---

## 🧪 Como Testar

### Teste Manual - Backend

```bash
# Listar tarefas
curl http://localhost:8080/tasks

# Criar tarefa
curl -X POST http://localhost:8080/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste","description":"Descrição","status":"todo"}'

# Atualizar tarefa (substitua {id})
curl -X PUT http://localhost:8080/tasks/{id} \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste Atualizado","description":"Nova descrição","status":"in_progress"}'

# Deletar tarefa (substitua {id})
curl -X DELETE http://localhost:8080/tasks/{id}
```

### Teste Manual - Frontend

1. Acesse http://localhost:5173
2. Clique em "+ Nova Tarefa"
3. Preencha título e descrição
4. Clique em "Criar"
5. Verifique se a tarefa aparece na coluna "A Fazer"
6. Clique em "Editar" e modifique a tarefa
7. Use "Mover para" para mudar de coluna
8. Clique em "Excluir" e confirme

---

## 👩‍💻 Autora

**Luiza Paula Inácio**

Entusiasta de tecnologia em transição de carreira, focada em Qualidade de Software (QA) e Desenvolvimento Full Stack.

- 💼 LinkedIn: [luiza-paula-inacio](https://www.linkedin.com/in/luiza-paula-inacio-6a25b1199/)
- 🐙 GitHub: [@seu-usuario](https://github.com/seu-usuario)

---

## 📝 Licença

Este projeto foi desenvolvido como parte de um desafio técnico e está disponível para fins educacionais.

---

## 🙏 Agradecimentos

Agradeço à **Veritas Consultoria Empresarial** pela oportunidade de participar deste desafio técnico.

---

**Desenvolvido com ❤️ e ☕ por Luiza Paula Inácio**
