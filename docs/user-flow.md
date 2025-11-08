# User Flow - Mini Kanban

## Fluxo Principal do Usuário

```
┌─────────────────────────────────────────────────────────────────┐
│                        INÍCIO                                    │
│                   Usuário acessa aplicação                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   VISUALIZAR KANBAN                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   A Fazer    │  │ Em Progresso │  │  Concluídas  │          │
│  │              │  │              │  │              │          │
│  │  [Tarefas]   │  │  [Tarefas]   │  │  [Tarefas]   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                ┌────────────┼────────────┐
                │            │            │
                ▼            ▼            ▼
    ┌──────────────┐  ┌──────────┐  ┌──────────┐
    │ CRIAR TAREFA │  │  EDITAR  │  │  MOVER   │
    └──────┬───────┘  │  TAREFA  │  │  TAREFA  │
           │          └────┬─────┘  └────┬─────┘
           │               │             │
           ▼               ▼             ▼
    ┌──────────────────────────────────────────┐
    │  Clica em "+ Nova Tarefa"                │
    └──────────────┬───────────────────────────┘
                   │
                   ▼
    ┌──────────────────────────────────────────┐
    │  FORMULÁRIO DE TAREFA                    │
    │  - Título (obrigatório)                  │
    │  - Descrição (opcional)                  │
    │  - Status (se editando)                  │
    └──────────────┬───────────────────────────┘
                   │
        ┌──────────┼──────────┐
        │                     │
        ▼                     ▼
    [SALVAR]             [CANCELAR]
        │                     │
        ▼                     ▼
    ┌──────────────────────────────────────────┐
    │  Validação                               │
    │  - Título preenchido?                    │
    │  - Status válido?                        │
    └──────────────┬───────────────────────────┘
                   │
        ┌──────────┼──────────┐
        │                     │
        ▼                     ▼
    [SUCESSO]             [ERRO]
        │                     │
        ▼                     ▼
    Tarefa criada/      Mensagem de erro
    atualizada          exibida
        │
        ▼
    ┌──────────────────────────────────────────┐
    │  Atualiza visualização do Kanban         │
    └──────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════

## AÇÕES ESPECÍFICAS POR TAREFA

┌─────────────────────────────────────────────────────────────────┐
│                    CARD DE TAREFA                                │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  Título da Tarefa                                      │     │
│  │  Descrição da tarefa...                                │     │
│  │                                                         │     │
│  │  [Editar] [Mover para ▼] [Excluir]                    │     │
│  │  Criada em: DD/MM/AAAA                                 │     │
│  └────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
                             │
                ┌────────────┼────────────┐
                │            │            │
                ▼            ▼            ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │  EDITAR  │  │  MOVER   │  │ EXCLUIR  │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             ▼             ▼             ▼
    Abre formulário  Seleciona nova  Confirma exclusão
    com dados        coluna de       │
    preenchidos      destino         ▼
             │             │         Tarefa removida
             ▼             ▼         do sistema
    Edita e salva    Tarefa movida
    alterações       para nova coluna
             │             │
             └──────┬──────┘
                    ▼
    ┌──────────────────────────────────────────┐
    │  Atualiza visualização do Kanban         │
    └──────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════

## FLUXO DE ESTADOS DA TAREFA

    ┌──────────────┐
    │  NOVA TAREFA │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐      ┌──────────────────┐      ┌──────────────┐
    │   A FAZER    │─────▶│  EM PROGRESSO    │─────▶│  CONCLUÍDAS  │
    │   (todo)     │      │  (in_progress)   │      │    (done)    │
    └──────┬───────┘      └────────┬─────────┘      └──────────────┘
           │                       │
           │◀──────────────────────┘
           │      (pode voltar)
           │
           └─────────────────────────────────────────▶
                    (pode pular etapas)


═══════════════════════════════════════════════════════════════════

## FEEDBACK VISUAL

┌─────────────────────────────────────────────────────────────────┐
│  ESTADOS DA APLICAÇÃO                                            │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │  LOADING    │  │   SUCESSO   │  │    ERRO     │            │
│  │             │  │             │  │             │            │
│  │  Spinner    │  │  Dados      │  │  Mensagem   │            │
│  │  animado    │  │  exibidos   │  │  de erro    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

## Resumo das Ações do Usuário

1. **Visualizar Tarefas**: O usuário vê todas as tarefas organizadas em 3 colunas
2. **Criar Tarefa**: Clica em "+ Nova Tarefa", preenche formulário e salva
3. **Editar Tarefa**: Clica em "Editar" no card, modifica dados e salva
4. **Mover Tarefa**: Seleciona nova coluna no dropdown "Mover para"
5. **Excluir Tarefa**: Clica em "Excluir", confirma e tarefa é removida
6. **Feedback**: Recebe indicações visuais de loading, sucesso ou erro

## Validações

- **Título obrigatório**: Sistema não permite criar/editar tarefa sem título
- **Status válido**: Apenas aceita: todo, in_progress, done
- **Confirmação de exclusão**: Usuário deve confirmar antes de excluir
