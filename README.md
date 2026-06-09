# Bar Praia Mar · Esplanada

Website one-page para o Bar Praia Mar (São Martinho do Porto), construído com React + Vite.
Paleta e identidade visual derivadas do logótipo (concha em areia sobre azul-baía).

## Como correr localmente

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Build de produção

```bash
npm run build
```

Os ficheiros finais ficam em `dist/`.

## Deploy no Vercel

1. Faz push do projeto para o GitHub
2. No Vercel: "Add New Project" → importa o repositório
3. O Vercel deteta Vite automaticamente — não é preciso configurar nada

## Estrutura

```
src/
  components/    → um componente por secção (Navbar, Hero, Menu, ...)
  data/          → menu e críticas (edita aqui os preços e pratos)
  styles/        → variáveis globais de cor e tipografia
public/
  logo.png       → logótipo original (favicon + Open Graph)
```

## Antes de publicar

- Confirmar os preços em `src/data/menu.js` com o dono
- Confirmar a morada e o horário em `src/components/Visit.jsx`
# praiamar
