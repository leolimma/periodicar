# Documentação do ELEMENTALPRO

## Visão Geral
O **ELEMENTALPRO** é uma aplicação web progressiva (PWA) interativa focada no ensino e exploração da química. Através de uma interface moderna e responsiva (construída com React e TypeScript), a aplicação oferece aos usuários uma experiência imersiva com a Tabela Periódica, incluindo recursos de Realidade Aumentada (RA) e uma Inteligência Artificial integrada para auxiliar nos estudos.

## Principais Funcionalidades

### 1. Tabela Periódica Interativa
- **Visualização Completa**: Apresenta todos os 118 elementos químicos em um layout organizado e de fácil navegação.
- **Detalhamento do Elemento**: Ao selecionar um elemento, um modal (`ElementDetailModal`) exibe informações detalhadas, propriedades físico-químicas, curiosidades e aplicações.

### 2. Recursos Multimídia e Modelos 3D
- **Átomo de Bohr em 3D**: Visualização interativa da estrutura atômica do elemento selecionado (elétrons, prótons, nêutrons), permitindo rotação e zoom.
- **Integração com YouTube**: Exibição de vídeos educativos complementares sobre elementos específicos de forma incorporada (`YouTubeElementVideo.tsx`).

### 3. Realidade Aumentada (RA) e QR Codes
- **Scanner de Realidade Aumentada (`ARScanner`)**: Utiliza a câmera do dispositivo para escanear QR Codes físicos ou digitais e projetar o elemento ou personagem em 3D sobre o ambiente real.
- **Galeria de Cartas QR (`QRGalleryModal`)**: Um repositório integrado com cartas colecionáveis em formato QR Code de cada elemento, prontas para interagir com o scanner de RA.

### 4. Assistente de Inteligência Artificial: "Professor Quântico"
- **Chatbot Educacional (`AIChemistModal`)**: Um assistente virtual amigável especializado em Química Geral, Orgânica e Inorgânica.
- **Processamento via Gemini AI**: Utiliza a API do Google Gemini (backend no `server.ts`) para gerar respostas em português de forma concisa, didática e cientificamente precisa.

### 5. Progressive Web App (PWA) e Acessibilidade
- **Instalável (PWA)**: O sistema detecta se está rodando no navegador e oferece a opção de instalar o app diretamente no dispositivo (Android, iOS ou Desktop) para uma experiência de aplicativo nativo.
- **Navegação Mobile Otimizada**: Conta com uma barra de navegação inferior (`MobileBottomNav.tsx`) projetada para telas menores, facilitando a troca ágil entre as seções: Tabela, RA, Cartas QR e Professor IA.

## Tecnologias e Bibliotecas Utilizadas
- **Frontend**: React 19, TypeScript, Vite.
- **Estilização e UI**: TailwindCSS 4, Framer Motion (para animações) e Lucide React (ícones).
- **Gráficos 3D**: Three.js.
- **Leitura/Geração de QR Code**: jsqr e qrcode.react.
- **Backend (API)**: Express.js integrado ao `@google/genai` (Gemini API).
