# CLI de Tarefas (MVC + Prisma + TypeScript + MongoDB)

Aplicativo de **linha de comando** completo, com arquitetura **MVC**, dois modelos (**Tarefa** e **Agendamento**) e **Prisma** como ORM, usando **MongoDB**.

## Requisitos
- Node.js 18+ e npm
- MongoDB rodando local ou remoto

## Passo a passo (do zero)

1. **Baixe e extraia** este projeto.
2. No terminal, entre na pasta:
   ```bash
   cd cli-tarefas-mvc-prisma-ts-mongo
   ```
3. **Instale as dependências**:
   ```bash
   npm install
   ```
4. **Gere o Client do Prisma**:
   ```bash
   npx prisma generate
   ```
5. **Sincronize o schema com o MongoDB**:
   ```bash
   npx prisma db push
   ```
6. **Inicie a aplicação**:
   ```bash
   npm run dev
   ```

> Dica: se for usar usuário e senha, altere `DATABASE_URL` no `.env` (ex.: `mongodb+srv://usuario:senha@host/banco`).

## Estrutura
```
src/
  controllers/
    tarefaController.ts
  models/
    agendamentoModel.ts
    tarefaModel.ts
  views/
    tarefaViews.ts
  db.ts
  index.ts
prisma/
  schema.prisma
.env
```

## Scripts úteis
- `npm run dev` — inicia o CLI em TypeScript
- `npm run build` — compila para `dist/`
- `npm start` — roda versão compilada
- `npm run prisma:push` — aplica schema no MongoDB
- `npm run prisma:studio` — abre o Studio

---

Boa codificação! 🚀
