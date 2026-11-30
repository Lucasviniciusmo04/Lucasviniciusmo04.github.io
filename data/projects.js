/**
 * Portfolio Content & Projects Data (EN / PT)
 * ------------------------------------------------------------
 * How to add a new project in the future (no HTML changes needed):
 * 1. Drop an optional screenshot into the `assets/` folder (e.g. `assets/my-project.png`).
 *    Leave `image: ""` to display the built-in minimalist placeholder automatically.
 * 2. Append a new object to the `projects` array below following the same schema.
 * 3. Set `github` or `demo` to `null` (or `""`) if a button should be omitted.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Lucas Oliveira",
    initials: "LO",
    email: "lucasviniciusmo@gmail.com",
    github: "https://github.com/Lucasviniciusmo04",
    linkedin: "https://www.linkedin.com/in/lucasoliviera/"
  },

  ui: {
    en: {
      metaTitle: "Lucas Oliveira — Software Engineering Student",
      metaDescription:
        "Portfolio of Lucas Oliveira, 2nd-year Software Engineering student focused on Python, Process Automation (RPA & AI), and Web Development.",
      nav: {
        about: "About",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact"
      },
      hero: {
        badge: "Open to Internships & Junior Roles",
        location: "Lisbon / Torres Vedras, Portugal",
        headline: "Software Engineering Student | Python, Automation & Web Development",
        summary:
          "Building practical software in Python, process automation workflows (RPA & applied AI), and fast, responsive web interfaces that turn manual tasks into reliable systems.",
        ctaProjects: "View Projects",
        ctaGithub: "GitHub",
        ctaContact: "Contact"
      },
      about: {
        label: "01 / About",
        title: "About Me",
        paragraphs: [
          "I am a 2nd-year Software Engineering student based in Lisbon / Torres Vedras, focused on turning repetitive manual processes into structured automated workflows and building practical, maintainable software tools.",
          "My learning approach is strictly hands-on: building real projects with Python, applied AI (RAG and structured extraction), Robotic Process Automation (UiPath), and modern frontend web technologies. I value clean architecture, continuous improvement, and am actively looking for internship, trainee, or junior opportunities in Software Engineering, IT, and Process Automation."
        ]
      },
      projects: {
        label: "02 / Work",
        title: "Featured Projects",
        subtitle:
          "Selected practical projects spanning AI-assisted retrieval, web automation, RPA workflows, and responsive web development.",
        btnDetails: "Details",
        btnCode: "View Code",
        btnDemo: "Live Demo",
        placeholderHint: "Preview coming soon"
      },
      modal: {
        problem: "Problem",
        solution: "Solution",
        features: "Key Features",
        gallery: "Workflow Snapshots",
        stack: "Tech Stack",
        close: "Close"
      },
      skills: {
        label: "03 / Stack",
        title: "Technical Skills",
        subtitle: "Core technologies and tools used across academic coursework and practical projects.",
        categories: [
          {
            name: "Languages",
            items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"]
          },
          {
            name: "Automation & AI",
            items: [
              "UiPath (Introductory)",
              "LangChain",
              "Selenium",
              "BeautifulSoup4",
              "OpenAI API",
              "Playwright"
            ]
          },
          {
            name: "Web & Frameworks",
            items: ["Tailwind CSS", "Bootstrap", "Streamlit"]
          },
          {
            name: "Tools",
            items: ["Git", "GitHub", "VS Code", "macOS / CLI"]
          }
        ]
      },
      contact: {
        label: "04 / Contact",
        title: "Get in Touch",
        subtitle:
          "Available for internships, trainee/junior positions, or technical collaborations in Software Development, IT, and Automation. Feel free to reach out directly.",
        linkedinLabel: "LinkedIn",
        linkedinAction: "Connect on LinkedIn",
        githubLabel: "GitHub",
        githubAction: "Explore Repositories",
        emailLabel: "Email",
        copyBtn: "Copy Email",
        copiedBtn: "Copied!",
        sendEmailBtn: "Send Email"
      },
      footer: {
        copyright: "© 2026 Lucas Oliveira",
        location: "Lisbon / Torres Vedras, Portugal"
      }
    },

    pt: {
      metaTitle: "Lucas Oliveira — Estudante de Engenharia de Software",
      metaDescription:
        "Portefólio de Lucas Oliveira, estudante do 2.º ano de Engenharia de Software focado em Python, Automação de Processos (RPA & IA) e Desenvolvimento Web.",
      nav: {
        about: "Sobre",
        projects: "Projetos",
        skills: "Competências",
        contact: "Contacto"
      },
      hero: {
        badge: "Disponível para Estágios e Posições Júnior",
        location: "Lisboa / Torres Vedras, Portugal",
        headline: "Estudante de Engenharia de Software | Python, Automação e Desenvolvimento Web",
        summary:
          "Desenvolvimento de soluções práticas em Python, fluxos de automação de processos (RPA e IA aplicada) e interfaces web rápidas e responsivas que transformam tarefas manuais em sistemas fiáveis.",
        ctaProjects: "Ver Projetos",
        ctaGithub: "GitHub",
        ctaContact: "Contacto"
      },
      about: {
        label: "01 / Sobre",
        title: "Sobre Mim",
        paragraphs: [
          "Sou estudante do 2.º ano de Engenharia de Software na zona de Lisboa / Torres Vedras, focado em transformar tarefas repetitivas em fluxos automatizados estruturados e em construir ferramentas de software úteis e fáceis de manter.",
          "A minha aprendizagem é orientada à prática através de projetos reais com Python, IA aplicada (RAG e extração estruturada de dados), Automação Robótica de Processos (UiPath) e desenvolvimento web front-end. Valorizo código limpo, melhoria contínua e procuro oportunidades de estágio, trainee ou posição júnior nas áreas de IT, Engenharia de Software e Automação."
        ]
      },
      projects: {
        label: "02 / Projetos",
        title: "Projetos em Destaque",
        subtitle:
          "Projetos práticos desenvolvidos nas áreas de IA aplicada a documentos, automação web, fluxos RPA e desenvolvimento front-end.",
        btnDetails: "Detalhes",
        btnCode: "Ver Código",
        btnDemo: "Live Demo",
        placeholderHint: "Pré-visualização em breve"
      },
      modal: {
        problem: "Problema",
        solution: "Solução",
        features: "Funcionalidades Principais",
        gallery: "Capturas do Fluxo",
        stack: "Tecnologias",
        close: "Fechar"
      },
      skills: {
        label: "03 / Competências",
        title: "Competências Técnicas",
        subtitle: "Principais tecnologias e ferramentas aplicadas no percurso académico e em projetos práticos.",
        categories: [
          {
            name: "Linguagens",
            items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"]
          },
          {
            name: "Automação & IA",
            items: [
              "UiPath (Introdutório)",
              "LangChain",
              "Selenium",
              "BeautifulSoup4",
              "OpenAI API",
              "Playwright"
            ]
          },
          {
            name: "Web & Frameworks",
            items: ["Tailwind CSS", "Bootstrap", "Streamlit"]
          },
          {
            name: "Ferramentas",
            items: ["Git", "GitHub", "VS Code", "macOS / CLI"]
          }
        ]
      },
      contact: {
        label: "04 / Contacto",
        title: "Entrar em Contacto",
        subtitle:
          "Disponível para estágios, programas de trainee/posições júnior ou colaborações em Desenvolvimento de Software, IT e Automação. Podes contactar-me diretamente pelos canais abaixo.",
        linkedinLabel: "LinkedIn",
        linkedinAction: "Conectar no LinkedIn",
        githubLabel: "GitHub",
        githubAction: "Ver Repositórios",
        emailLabel: "Email",
        copyBtn: "Copiar Email",
        copiedBtn: "Copiado!",
        sendEmailBtn: "Enviar Email"
      },
      footer: {
        copyright: "© 2026 Lucas Oliveira",
        location: "Lisboa / Torres Vedras, Portugal"
      }
    }
  },

  projects: [
    {
      id: "hr-rag-assistant",
      categoryTag: "Python · RAG · LLM",
      image: "assets/hr-rag-assistant.png",
      stack: ["Python", "LangChain", "FAISS", "Streamlit", "OpenAI API"],
      github: "https://github.com/Lucasviniciusmo04/hr-rag-assistant",
      demo: null,
      en: {
        title: "HR Policy AI Assistant (RAG)",
        summary:
          "Python AI assistant that answers internal HR policy questions strictly grounded in company PDF documents using Retrieval-Augmented Generation (RAG).",
        problem:
          "Employees frequently spend time searching through dense internal HR manuals for rules on vacation scheduling, remote work, or expense reimbursements, while generic LLMs risk hallucinating non-existent company policies.",
        solution:
          "Built a local RAG pipeline in Python using LangChain (LCEL) that ingests PDF manuals, indexes vector embeddings in memory with FAISS, and constrains GPT-4o-mini responses strictly to retrieved document passages via a Streamlit chat interface.",
        features: [
          "PDF ingestion and semantic chunking with PyPDFLoader and RecursiveCharacterTextSplitter (1,000-character chunks with 200-character overlap).",
          "In-memory vector search powered by FAISS and OpenAI text-embedding-3-small, retrieving the top-4 most relevant policy excerpts per query.",
          "Controlled LCEL generation chain with a strict system prompt that refuses out-of-scope questions to prevent hallucinations.",
          "Clean conversational Streamlit interface with environment-isolated API credentials via python-dotenv."
        ]
      },
      pt: {
        title: "Assistente de IA para Políticas de RH (RAG)",
        summary:
          "Assistente de IA em Python que responde a perguntas sobre políticas internas de RH com base em documentos, utilizando arquitetura Retrieval-Augmented Generation (RAG).",
        problem:
          "Os colaboradores perdem frequentemente tempo a procurar regras sobre marcação de férias, teletrabalho ou reembolsos em extensos manuais internos de RH, enquanto modelos de IA genéricos correm o risco de inventar políticas inexistentes.",
        solution:
          "Desenvolvi uma pipeline RAG em Python com LangChain (LCEL) que processa manuais em PDF, indexa embeddings vetoriais em memória com FAISS e restringe as respostas do modelo GPT-4o-mini exclusivamente aos excertos recuperados, através de uma interface em Streamlit.",
        features: [
          "Ingestão de PDF e divisão semântica com PyPDFLoader e RecursiveCharacterTextSplitter (blocos de 1000 caracteres com sobreposição de 200).",
          "Pesquisa vetorial local em memória com FAISS e OpenAI text-embedding-3-small, recuperando os 4 excertos mais relevantes por pergunta.",
          "Chain em LCEL resistente a alucinações, com prompt restritivo que recusa explicitamente questões fora do contexto do documento.",
          "Interface conversacional limpa em Streamlit com gestão segura de variáveis de ambiente via python-dotenv."
        ]
      }
    },
    {
      id: "ai-contact-scraper",
      categoryTag: "CLI · Scraping · AI",
      image: "", // Drop e.g. "assets/ai-contact-scraper.png" here when ready
      stack: ["Python", "Selenium", "BeautifulSoup4", "Pydantic", "OpenAI API"],
      github: "https://github.com/Lucasviniciusmo04/ai-contact-scraper",
      demo: null,
      en: {
        title: "AI Business Contact Scraper",
        summary:
          "Modular command-line (CLI) tool that automates business website navigation and extracts structured commercial contacts to CSV using AI.",
        problem:
          "Traditional scrapers built on fixed CSS selectors or regex break across varied company website layouts, JavaScript-rendered SPAs, and lazy-loaded footers, making commercial contact collection fragile and manual.",
        solution:
          "Engineered a layout-agnostic Python CLI pipeline combining headless Selenium rendering, token-optimized HTML sanitization with BeautifulSoup4, smart second-level contact page crawling, and OpenAI GPT-4o Structured Outputs validated by Pydantic.",
        features: [
          "Headless Chrome rendering via Selenium with automatic footer scrolling for lazy-loaded content and partial DOM recovery (window.stop()) on timeouts.",
          "HTML sanitization with BeautifulSoup4 that strips heavy tags while preserving mailto:, tel:, WhatsApp (wa.me), and social href links.",
          "Automatic second-level internal crawling (/contact, /contato, /atendimento) with field merging when phone or WhatsApp data is missing on the homepage.",
          "Type-safe 7-column CSV export enforced by Pydantic Structured Outputs, writing incrementally row-by-row for fault tolerance."
        ]
      },
      pt: {
        title: "AI Business Contact Scraper",
        summary:
          "Ferramenta modular em linha de comandos (CLI) que automatiza a navegação em websites empresariais e extrai contactos comerciais estruturados para CSV com apoio de IA.",
        problem:
          "Scrapers tradicionais baseados em seletores CSS fixos ou expressões regulares falham perante websites empresariais com layouts distintos, páginas dinâmicas (SPAs) e rodapés com carregamento diferido.",
        solution:
          "Desenvolvi uma pipeline modular em Python (CLI) independente do layout de cada domínio, combinando renderização headless com Selenium, limpeza de HTML otimizada para tokens com BeautifulSoup4, navegação secundária inteligente e extração estruturada com GPT-4o e Pydantic.",
        features: [
          "Renderização em Chrome Headless via Selenium com scroll automático até ao rodapé e aproveitamento de DOM parcial (window.stop()) em caso de timeout.",
          "Sanitização de HTML com BeautifulSoup4 que remove tags pesadas preservando links href valiosos (mailto:, tel:, wa.me e redes sociais).",
          "Pesquisa secundária inteligente em páginas internas (/contact, /contato, /atendimento) com fusão de campos quando faltam contactos na página inicial.",
          "Exportação validada para CSV de 7 colunas garantida por Pydantic Structured Outputs, com gravação incremental tolerante a falhas."
        ]
      }
    },
    {
      id: "invoice-rpa-workflow",
      categoryTag: "UiPath · RPA · Agentic AI",
      image: "assets/invoice-rpa-workflow.jpg",
      gallery: [
        {
          src: "assets/invoice-rpa-workflow.jpg",
          captionEn: "End-to-end Maestro Flow orchestration",
          captionPt: "Orquestração completa do fluxo em Maestro"
        },
        {
          src: "assets/invoice-rpa-mapping.jpg",
          captionEn: "RPA Document Understanding input/output mapping",
          captionPt: "Mapeamento de dados do workflow RPA"
        },
        {
          src: "assets/invoice-rpa-hitl.jpg",
          captionEn: "Human-in-the-Loop Quick Approval Form",
          captionPt: "Formulário Quick Approval (Human-in-the-Loop)"
        }
      ],
      stack: ["UiPath Studio", "RPA", "AI Agents"],
      github: null,
      demo: null,
      en: {
        title: "Invoice Processing RPA Workflow",
        summary:
          "Robotic Process Automation (RPA) workflow in UiPath integrated with AI agents for automated invoice reading, validation, review, and file routing.",
        note:
          "Developed as a cloud-native UiPath Studio Web & Maestro solution package (.uis) integrating RPA Document Understanding, an AI Agent, and Action Center HITL forms.",
        problem:
          "Manual invoice triage requires monitoring shared folders, extracting vendor and payment data from PDFs, checking for missing fields or budget thresholds, and routing exceptions for approval—introducing delays and manual errors.",
        solution:
          "Designed an event-driven agentic workflow in UiPath Studio Web triggered when an invoice PDF is uploaded to Google Drive, chaining RPA field extraction, an AI rule-evaluation Agent, and Human-in-the-Loop Quick Forms before routing approved files.",
        features: [
          "Automated Google Drive File Created trigger that starts processing as soon as a new PDF invoice arrives.",
          "RPA workflow with UiPath Document Understanding extracting Vendor Name, Invoice Number, Date, and Amount.",
          "AI Agent decision engine that auto-approves complete invoices within limit (<= 500) and flags missing fields or over-limit totals for review.",
          "Human-in-the-Loop Quick Form (Action Center / Email / Teams / Slack) for manual exception approval or rejection, followed by automated Drive folder routing."
        ]
      },
      pt: {
        title: "Invoice Processing RPA Workflow",
        summary:
          "Fluxo de automação robótica de processos (RPA) em UiPath integrado com agentes de IA para leitura, revisão e encaminhamento automatizado de faturas.",
        note:
          "Desenvolvido como pacote de solução cloud no UiPath Studio Web & Maestro (.uis), integrando RPA Document Understanding, Agente de IA e formulários Human-in-the-Loop.",
        problem:
          "A triagem manual de faturas obriga a monitorizar pastas partilhadas, extrair dados de fornecedores e valores de PDFs, verificar campos em falta ou limites de aprovação e encaminhar exceções manualmente, gerando atrasos e erros.",
        solution:
          "Modelei um fluxo orientado a eventos no UiPath Studio Web acionado pela entrada de PDFs no Google Drive, encadeando extração documental via RPA, um Agente de IA para avaliação de regras de negócio e formulários Quick Approval para revisão humana.",
        features: [
          "Trigger automático no Google Drive (File Created) que inicia o fluxo assim que uma nova fatura em PDF é carregada.",
          "Extração estruturada de Fornecedor, Número da Fatura, Data e Montante através de UiPath Document Understanding.",
          "Agente de IA que aprova automaticamente faturas completas dentro do limite (<= 500) e encaminha para revisão faturas com dados omissos ou acima do valor limite.",
          "Formulário Human-in-the-Loop (Quick Form via Action Center / Email / Teams / Slack) para decisão de aprovação/rejeição e organização automática de pastas no Google Drive."
        ]
      }
    },
    {
      id: "coach-sequeira-platform",
      categoryTag: "Web Platform · Frontend · QA",
      image: "assets/coach-sequeira.jpg",
      stack: ["HTML5", "Tailwind CSS", "JavaScript", "GitHub Pages"],
      github: "https://github.com/Lucasviniciusmo04/Site-coach-sequeira-",
      demo: "https://lucasviniciusmo04.github.io/Site-coach-sequeira-/",
      en: {
        title: "Coach Sequeira Web Platform",
        summary:
          "Responsive web platform developed for a natural bodybuilding coach and WNBF Pro athlete, focused on service presentation, performance, and mobile experience.",
        problem:
          "An online fitness coach and WNBF Pro natural bodybuilder needed a fast, structured, mobile-first platform to present his coaching pillars, competitive archives, and client transformations while streamlining 1:1 coaching inquiries.",
        solution:
          "Built and deployed a multi-page static platform using semantic HTML5, Tailwind CSS, and vanilla ES6+ JavaScript with GSAP scroll storytelling, verified by an automated end-to-end UI/UX test suite in Python and Playwright.",
        features: [
          "Multi-page architecture covering coaching pillars (Training, Nutrition, Mindset) and competitive season archives.",
          "Instant client-side PT/EN bilingual toggle and persistent Dark/Light theme switcher via localStorage.",
          "Responsive mobile-first layout enhanced with smooth scroll-driven sections and evolution timeline using GSAP 3 & ScrollTrigger.",
          "Automated Python + Playwright QA suite checking console errors, broken links (404), external CTAs, and mobile viewports."
        ]
      },
      pt: {
        title: "Coach Sequeira Web Platform",
        summary:
          "Landing page e plataforma responsiva desenvolvida para um treinador e atleta de culturismo natural, focada em apresentação de serviços, performance e experiência mobile.",
        problem:
          "Um treinador online e atleta profissional WNBF precisava de uma presença web rápida, credível e mobile-first para apresentar os seus pilares de acompanhamento, histórico competitivo e transformações de atletas, facilitando novos contactos 1:1.",
        solution:
          "Desenvolvi e publiquei uma plataforma estática multi-página com HTML5 semântico, Tailwind CSS e JavaScript puro (ES6+) com interações GSAP, validada por uma suite automatizada de testes UI/UX em Python e Playwright.",
        features: [
          "Arquitetura multi-página dedicada aos pilares de serviço (Treino, Nutrição, Mindset) e ao arquivo competitivo do atleta.",
          "Troca instantânea de idioma PT/EN no cliente e alternância de tema Escuro/Claro persistida em localStorage.",
          "Layout mobile-first com galeria de transformações e linha temporal interativa construídas com GSAP 3 e ScrollTrigger.",
          "Suite automatizada de testes end-to-end em Python + Playwright para validar responsividade mobile, erros de consola e integridade de links."
        ]
      }
    }
  ]
};
