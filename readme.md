# WOZ Simulator — Servidor (Node.js)

Servidor backend para o simulador **Wizard of Oz** aplicado ao ensino clínico.  
Responsável por autenticação, gerenciamento de sessões, comunicação em tempo real via WebSocket e persistência de histórico/feedbacks.

---

## ✨ Funcionalidades

- **API REST** para autenticação e recursos da aplicação:
  - Usuários (professor/aluno)
  - Cenários clínicos
  - Sessões de simulação
  - Feedbacks e métricas
- **Comunicação em tempo real** via **WebSocket**
- **Registro de eventos da simulação** (timeline)
- **Histórico de simulações**
- **Armazenamento seguro** de tokens/session
- Estrutura modular, escalável e documentada

---

## 🧱 Stack

- [Node.js](https://nodejs.org/) (>= 18 LTS)
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/) (ou `ws`, conforme necessidade)
- [TypeScript](https://www.typescriptlang.org/)
- [PostgreSQL](https://www.postgresql.org/) + [Prisma ORM](https://www.prisma.io/)
- [JWT](https://jwt.io/) para autenticação
- [Jest](https://jestjs.io/) (testes)
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)

---

## 📦 Instalação

### Pré-requisitos

- Node.js >= 18
- PostgreSQL (local ou em nuvem)

### Clonar e instalar dependências

```bash
git clone https://github.com/seu-usuario/woz-simulator-server.git
cd woz-clinical-simulator-server

# Dependências
npm install
```
