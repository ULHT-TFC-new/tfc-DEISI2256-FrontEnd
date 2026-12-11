# Plataforma de gestão de TFC — Frontend (DEISI2256)

TFC da Licenciatura em Engenharia Informática da Universidade Lusófona, ano letivo 2026/27.
Autor: Máximo Machado Nunes (a22408741) · Orientador: Prof. Luís Gomes

Este repositório tem o **frontend** da nova plataforma de gestão de TFC do DEISI ([deisi.ulusofona.pt/tfc](https://deisi.ulusofona.pt/tfc)) e a documentação de requisitos feita em conjunto com o DEISI2257.

A reconstrução da plataforma está dividida em três TFC:

| TFC | Responsabilidade |
|---|---|
| **DEISI2256 (este repositório)** | Frontend: a interface de toda a plataforma, para alunos, docentes e coordenação |
| DEISI2257 | Backend: regras, API REST e base de dados; avaliação e reporting |
| DEISI2258 | Verificação automática dos entregáveis no GitHub |

## Organização do repositório

| Pasta | Conteúdo |
|---|---|
| `frontend/` | Aplicação em React 19 e Vite 8 (ver `frontend/README.md`) |
| `frontend/mockups/` | Mockups estáticos em HTML e CSS dos ecrãs principais (ver `frontend/mockups/README.md`) |
| `docs/` | Documentação: inquérito, processos, modelo de dados, utilização de IA, casos de uso e registo do projeto |
| `ferramentas/` | Scripts que geram os diagramas do modelo de dados e os gráficos da análise do inquérito |
| `backend/` | Cópia do backend do DEISI2257, usada para desenvolver e testar o frontend contra a API |

**Porque é que o backend está aqui:** o backend é desenvolvido pelo DEISI2257. Está neste repositório para o frontend poder ser corrido e testado localmente contra a API real, com os mesmos dados de demonstração. O desenvolvimento do backend é feito no repositório do DEISI2257.

## Documentação (`docs/`)

| Ficheiro | Conteúdo |
|---|---|
| [`01_inquerito.md`](docs/01_inquerito.md) | Perguntas do inquérito aos utilizadores |
| [`analise-exploratoria.md`](docs/analise-exploratoria.md) | Análise das 60 respostas ao inquérito |
| [`02_processos.md`](docs/02_processos.md) | 9 macro-processos e 46 processos, com as fichas e as máquinas de estados |
| [`03_modelo_de_dados.md`](docs/03_modelo_de_dados.md) | Modelo de classes e modelo E-R, global e por área |
| [`04_utilizacao_de_ia.md`](docs/04_utilizacao_de_ia.md) | Utilização de IA generativa no trabalho |
| [`05_casos_de_uso.md`](docs/05_casos_de_uso.md) | 47 casos de uso, 108 casos de teste e diagrama de atividades |
| [`reunião.md`](docs/reunião.md) | Registo do projeto: planeamento, diário de bordo e reuniões com o orientador |

## Como correr

Requisitos: Docker e Docker Compose, Node.js 20.19 ou 22.12 (ou superior).

No GitHub Codespaces, o dev container (`.devcontainer/`) instala as dependências do frontend e as extensões do projeto automaticamente.

**1. Backend e base de dados** (contentores `db` e `backend`):

```bash
cd backend
cp .env.example .env      # alterar as passwords
docker compose up --build
```

Para carregar os dados de demonstração:

```bash
docker compose exec backend python manage.py carregar_demo
```

A API fica em `http://localhost:8000/api/` (por exemplo, `/api/estado/`, `/api/cursos/` e `/api/propostas/`).

**2. Frontend**, noutro terminal:

```bash
cd frontend
npm install # só da primeira vez; no Codespaces (dev container) já está feito
npm run dev
```

Abrir `http://localhost:5173`. A página mostra a lista de temas a partir da API, com filtros por pesquisa, curso, tecnologia e orientador. Se o backend não estiver a correr, a página mostra uma mensagem de erro.

**3. Mockups:** abrir `frontend/mockups/index.html` no browser, ou, no Codespaces, correr `python3 -m http.server 8080` na pasta `frontend/mockups` e abrir a porta 8080.

## Estado (1.ª entrega intercalar, 13/12/2026)

- Requisitos, processos, casos de uso e modelo de dados concluídos, em conjunto com o DEISI2257.
- Mockups dos ecrãs das propostas, candidaturas e atribuição, revistos com o orientador.
- Primeira página em React ligada à API do backend.
- Próximo passo: entregas e avaliação (módulo 2), com o contentor do frontend e a publicação na infraestrutura da Universidade Lusófona.
