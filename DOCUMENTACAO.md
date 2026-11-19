# Documentação do ELEMENTALPRO

> 📖 **Memória e Diretrizes de Preservação**:  
> Para detalhes completos sobre regras de não-regressão, contratos de dados e salvaguarda das partes concluídas, consulte a [Memória de Projeto](MEMORIA_DO_PROJETO.md).

## Visão Geral
O **ELEMENTALPRO** é uma aplicação web progressiva (PWA) interativa focada no ensino e exploração da química. Através de uma interface moderna e responsiva (construída com React e TypeScript), a aplicação oferece aos usuários uma experiência imersiva com a Tabela Periódica, incluindo recursos de Realidade Aumentada (RA) e uma Inteligência Artificial integrada para auxiliar nos estudos.

## Principais Funcionalidades

### 1. Tabela Periódica Interativa
- **Visualização Completa (3 Modos)**: Apresenta todos os 118 elementos químicos em três modos de navegação: Tabela Clássica 18C, Cards Touch e Agrupamento por Famílias.
- **Filtros e Busca**: Busca em tempo real por nome, símbolo ou número atômico, além de filtros por estado físico (sólido, líquido, gás, sintético) e categorias químicas.
- **Detalhamento do Elemento**: Ao selecionar um elemento, um modal (`ElementDetailModal`) exibe informações detalhadas, propriedades físico-químicas, curiosidades e aplicações.

### 2. Recursos Multimídia e Modelos 3D
- **Átomo de Bohr em 3D**: Visualização interativa da estrutura atômica do elemento selecionado (elétrons em órbitas esféricas, prótons e nêutrons), permitindo rotação e visualização em tempo real.
- **Integração com YouTube**: Exibição de vídeos educativos complementares sobre elementos específicos de forma incorporada (`YouTubeElementVideo.tsx`) e atalhos para os canais Periodic Videos e experimentos em português.

### 3. Realidade Aumentada (RA) e QR Codes
- **Scanner de Realidade Aumentada (`ARScanner`)**: Utiliza a câmera do dispositivo para escanear QR Codes físicos ou digitais e projetar o avatar 3D interativo do elemento sobre o ambiente.
- **Simulador de QR Code Embutido**: Permite testar todos os avatares 3D mesmo em ambientes sem câmera ou sem QR Codes físicos impressos.
- **Avatar 3D do Elemento (`ARCharacter3D`)**: Mascote animado tridimensional com textura dinâmica, anéis atômicos orbitais, comandos de ação ("Dançar", "Carga") e sintetizador de voz (Web Speech API).
- **Galeria de Cartas QR (`QRGalleryModal`)**: Repositório completo com cartas colecionáveis em formato QR Code de cada elemento, prontas para visualização, impressão (`window.print()`) e escaneamento.

### 4. Assistente de Inteligência Artificial: "Professor Quântico"
- **Chatbot Educacional (`AIChemistModal`)**: Um assistente virtual amigável especializado em Química Geral, Orgânica e Inorgânica.
- **Processamento via Gemini AI**: Utiliza o SDK oficial `@google/genai` (backend no `server.ts` e serverless no `netlify/functions/api.ts`) integrado ao modelo `gemini-3.6-flash`.

### 5. Progressive Web App (PWA) e Acessibilidade
- **Instalável (PWA)**: O sistema detecta o navegador e oferece a opção de instalar o app diretamente no dispositivo (Android, iOS ou Desktop) para uma experiência de aplicativo nativo.
- **Service Worker e Offline**: Cache de recursos essenciais para carregamento instantâneo.
- **Navegação Mobile Otimizada**: Conta com uma barra de navegação inferior (`MobileBottomNav.tsx`) projetada para telas menores, facilitando a troca ágil entre as seções: Tabela, Scanner RA e Professor IA.

## Tecnologias e Bibliotecas Utilizadas
- **Frontend**: React 19, TypeScript, Vite.
- **Estilização e UI**: TailwindCSS 4 via `@tailwindcss/vite` e Lucide React (ícones).
- **Gráficos 3D**: Three.js.
- **Leitura/Geração de QR Code**: jsqr e qrcode.react.
- **Backend & Serverless (API)**: Express.js (dev/local) e Netlify Functions (prod) integrados ao `@google/genai` (Gemini API).
