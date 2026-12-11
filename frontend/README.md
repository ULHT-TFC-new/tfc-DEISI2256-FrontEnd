# Frontend — Plataforma de gestão de TFC (DEISI2256)

Interface da plataforma de gestão de TFC, em React 19 e Vite 8. Os dados vêm da API REST do backend (DEISI2257); o frontend não acede diretamente à base de dados.

## Correr em desenvolvimento

O backend tem de estar a correr (ver o `README.md` da raiz do repositório).

```bash
npm install       # só da primeira vez; no Codespaces (dev container) já está feito
npm run dev       # http://localhost:5173
npm run lint      # verificação do código com o Oxlint
npm run build     # versão de produção, na pasta dist/
```

A página pede os dados a /api, que o Vite reencaminha para o backend em http://localhost:8000 (proxy em vite.config.js). Assim funciona também no GitHub Codespaces, onde as dependências se instalam automaticamente (.devcontainer).

## O que já existe

- **Lista de temas** (`src/App.jsx`): pede ao backend os cursos (`GET /api/cursos/`) e as propostas disponíveis (`GET /api/propostas/`), com filtros por pesquisa, curso, tecnologia e orientador, aplicados no backend. Mostra o código, o título, o orientador, os cursos, as tecnologias e o número de candidaturas de cada tema.
- Se o backend não responder, a página mostra uma mensagem de erro.

## Organização

| Pasta / ficheiro | Conteúdo |
|---|---|
| `src/` | Código da aplicação React |
| `public/` | Ficheiros estáticos |
| `mockups/` | Mockups estáticos em HTML e CSS (ver `mockups/README.md`) |
| `vite.config.js` | Configuração do Vite |
| `.oxlintrc.json` | Regras do Oxlint |

## Próximos passos

- - Implementar os ecrãs por módulos, pela ordem do planeamento: primeiro a configuração do ano letivo e a importação dos dados da plataforma atual, depois as entregas e a avaliação.
- Criar o contentor do frontend (Dockerfile) para a publicação, junto com os contentores do backend e da base de dados.
