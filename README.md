# SolverAdaptive

**Versão:** 3.1

Plataforma de aprendizado adaptativo que utiliza Inteligência Artificial para personalizar a experiência educacional de cada aluno.

## 📋 Descrição

O SolverAdaptive é uma aplicação web educacional que combina um currículo de referência estruturado com experiências de aprendizado adaptativas. A plataforma utiliza IA (GPT) para gerar conteúdos personalizados, incluindo:

- **Chatbot Inteligente**: Assistente virtual para dúvidas sobre o conteúdo
- **Flashcards**: Cards interativos para memorização
- **Quizzes**: Questionários adaptativos para avaliação
- **Podcasts**: Áudio gerado por IA sobre os temas do módulo
- **Infográficos**: Visualizações geradas automaticamente

## 🏗️ Arquitetura

```
app/
├── backend/         # API PHP
│   ├── config.php   # Configurações (API Keys)
│   ├── solveradaptive.sqlite3  # Banco de dados SQLite
│   ├── index_*.php  # Endpoints da API
│   ├── fn_*.php     # Funções de dados
│   ├── podcasts/    # Arquivos de áudio gerados
│   └── infographics/# Imagens geradas
│
└── frontend/        # Interface Web (Vanilla JS)
    ├── index.html   # Página principal
    ├── script.js    # Inicialização
    ├── style.css    # Estilos globais
    ├── ai/          # Integração com IA
    ├── application/ # Componentes de aplicação
    ├── assets/      # Recursos estáticos
    ├── components/  # Componentes reutilizáveis
    ├── data/        # Modelos de dados
    └── parts/       # Seções da aplicação
        ├── curriculum/  # Currículo de Referência
        └── experience/  # Experiência Adaptativa
```

## 🚀 Funcionalidades

### Currículo de Referência

- Visualização de programas e módulos
- Competências e desafios
- Autores e teorias
- Glossário de termos
- Unidades de conteúdo

### Experiência Adaptativa

- **Desafios personalizados** - Problemas adaptados ao perfil do aluno
- **Flashcards** - Cards interativos com frente/verso para memorização
- **Quizzes** - Questões de múltipla escolha com feedback imediato
- **Chatbot** - Assistente IA integrado via OpenAI ChatKit
- **Podcast** - Áudio educativo gerado por IA
- **Infográfico** - Visualização gráfica do conteúdo

## 🛠️ Tecnologias

As tecnologias escolhidas foram pensadas para serem minimalistas, sem necessitar frameworks complexos. Ela roda em um servidor Apache simples.

### Frontend

- **HTML5 / CSS3 / JavaScript** (Vanilla JS)
- **Marked.js** - Renderização de Markdown
- **OpenAI ChatKit** - Interface do chatbot

### Backend

- **PHP 8+**
- **SQLite 3** - Banco de dados leve e portátil
- **OpenAI API** - Geração de conteúdo (GPT-5.2)

## ⚙️ Configuração

### Requisitos

- Servidor web com PHP 8+
- SQLite 3 (geralmente já incluído no PHP)
- Chave de API da OpenAI

### Instalação

1. Clone o repositório:

```bash
git clone <repository-url>
cd solveradaptive/app
```

2. Configure o banco de dados em `backend/config.php`:

```php
// O banco SQLite já está incluído no projeto
// Localização: backend/solveradaptive.sqlite3

$openai_api_key = "sua-api-key-openai";
$chatkit_workflow_id = "seu-workflow-id";
```

> 💡 **Nota**: O SQLite não requer configuração de servidor, usuário ou senha. O banco de dados é um arquivo único (`solveradaptive.sqlite3`) que já está incluído no projeto.

3. Configure o caminho do backend em `frontend/application/settings/Settings.js`:

```javascript
const Settings = {
    backendPath: 'http://localhost:8889/path/to/backend/',
    version: '3.1',
}
```

4. Inicie um servidor local para o frontend:

```bash
# Usando PHP
php -S localhost:8080 -t frontend

# Ou usando Python
python -m http.server 8080 --directory frontend
```

5. Configure o servidor PHP para o backend (ex: MAMP, XAMPP, ou nginx).

## 📡 API Endpoints

### Dados (`index_data.php`)

| Resource                | Descrição               |
| ----------------------- | ------------------------- |
| `get_programs`        | Lista cursos              |
| `get_modules`         | Lista módulos            |
| `get_units`           | Lista unidades            |
| `get_authors`         | Lista autores             |
| `get_theories`        | Lista teorias             |
| `get_glossary`        | Lista glossário          |
| `get_competencies`    | Lista competências       |
| `get_deliverables`    | Lista entregas            |
| `get_students`        | Lista alunos              |
| `get_prompts`         | Lista prompts             |
| `get_prompt_segments` | Lista segmentos de prompt |

### IA (`index_ai.php`)

Endpoint para geração de conteúdo via OpenAI.

### Chatbot (`index_chatbot.php`)

Endpoint para integração com OpenAI ChatKit.

### Mídia

- `index_podcast.php` - Geração de podcasts
- `index_infographic.php` - Geração de infográficos
- `index_upload.php` - Upload de arquivos (atividades encaminhadas pelos alunos para feedback)

## 📁 Estrutura de Dados

### Models (Frontend)

- `Programs` - Cursos
- `Modules` - Módulos do currículo
- `Units` - Unidades de conteúdo
- `Students` - Dados dos alunos para testes
- `Authors` - Autores referenciados
- `Theories` - Teorias e conceitos
- `Glossary` - Termos e definições
- `Competencies` - Competências a desenvolver
- `Deliverables` - Entregas/produtos dos desafios
- `Prompts` - Templates de prompts IA
- `PromptSegments` - Segmentos de prompts

## 🎨 Componentes UI

### Application

- `Tools` - Ferramentas auxiliares
- `Links` - Hiperlinks com tooltips explicativos
- `Prompt` - Interface e geração de prompts
- `Storage` - Gerenciamento de localStorage - dados dos alunos
- `Notification` - Sistema de notificações
- `Settings` - Configurações

### Components

- `Header` - Cabeçalho com seletores
- `Footer` - Rodapé
- `Home` - Página inicial
- `Section` - Container de seções

### Parts

- `Curriculum` - Interface e funções do "Currículo de Referência"
- `Experience` - Interface e funções da "Experiência Adaptativa"


## 🔒 Segurança

> ⚠️ **Importante**: O arquivo `config.php` contém credenciais sensíveis. Certifique-se de:
>
> - Nunca commitar credenciais em repositórios públicos
> - Usar variáveis de ambiente em produção
> - Restringir acesso ao arquivo via `.htaccess`

## 📄 Licença

Projeto proprietário da [Solvertank](https://solvertank.tech), todos os direitos reservados.
