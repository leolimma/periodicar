# Documentação do ELEMENTALPRO

> 📖 **Memória e Diretrizes de Preservação**:  
> Para detalhes completos sobre regras de não-regressão, contratos de dados e salvaguarda das partes concluídas, consulte a [Memória de Projeto](MEMORIA_DO_PROJETO.md).

## Visão Geral
O **ELEMENTALPRO** é uma aplicação web progressiva (PWA) interativa focada no ensino e exploração da química. Através de uma interface moderna e responsiva (construída com React e TypeScript), a aplicação oferece aos usuários uma experiência imersiva com a Tabela Periódica, incluindo modelos atômicos 3D, cartas interativas em QR Code direcionando para a página e vídeo de cada elemento, e Inteligência Artificial integrada para auxiliar nos estudos.

## Principais Funcionalidades

### 1. Tabela Periódica Interativa
- **Visualização Completa (3 Modos)**: Apresenta todos os 118 elementos químicos em três modos de navegação: Tabela Clássica 18C, Cards Touch e Agrupamento por Famílias.
- **Filtros e Busca**: Busca em tempo real por nome, símbolo ou número atômico, além de filtros por estado físico (sólido, líquido, gás, sintético) e categorias químicas.
- **Detalhamento do Elemento (`ElementDetailModal`)**: Abre como padrão na aba **Vídeo YouTube**, permitindo também alternar para **Propriedades** (com modelo atômico de Bohr 3D) e **QR Code**.

### 2. Recursos Multimídia e Modelos 3D
- **Integração com YouTube (`YouTubeElementVideo.tsx`)**: Exibição principal de vídeos educativos complementares sobre elementos específicos e atalhos para os canais Periodic Videos e experimentos em português.
- **Átomo de Bohr em 3D (`BohrAtom3D.tsx`)**: Visualização interativa da estrutura atômica do elemento selecionado (elétrons em órbitas esféricas, prótons e nêutrons).

### 3. QR Codes e Navegação Direta
- **QR Codes com URL Direta (`src/utils/elementQR.ts`)**: Cada elemento possui um QR Code contendo sua URL direta (`/?element=<número>`). Ao ser escaneado pela câmera nativa do celular ou pelo leitor do aplicativo, direciona automaticamente para a página do elemento com o vídeo em destaque.
- **Leitor de QR Code (`QRScanner.tsx`)**: Utiliza a câmera do dispositivo via `jsQR` (ou o simulador embutido) para escanear cartas QR e abrir imediatamente a página de vídeo do elemento.
- **Galeria de Cartas QR (`QRGalleryModal.tsx`)**: Repositório completo com cartas colecionáveis em formato QR Code de cada elemento, prontas para visualização, impressão (`window.print()`) e acesso direto à página de vídeo.

### 4. Assistente de Inteligência Artificial: "Professor Quântico"
- **Chatbot Educacional (`AIChemistModal.tsx`)**: Um assistente virtual amigável especializado em Química Geral, Orgânica e Inorgânica.
- **Processamento via Gemini AI**: Utiliza o SDK oficial `@google/genai` (backend no `server.ts` e serverless no `netlify/functions/api.ts`) integrado ao modelo `gemini-3.6-flash`.

### 5. Progressive Web App (PWA) e Acessibilidade
- **Instalável (PWA)**: O sistema detecta o navegador e oferece a opção de instalar o app diretamente no dispositivo (Android, iOS ou Desktop) para uma experiência de aplicativo nativo.
- **Service Worker e Offline**: Cache de recursos essenciais para carregamento instantâneo.
- **Navegação Mobile Otimizada**: Conta com uma barra de navegação inferior (`MobileBottomNav.tsx`) projetada para telas menores, facilitando a troca ágil entre Tabela, Ler QR, Cartas QR e Professor IA.

## Tecnologias e Bibliotecas Utilizadas
- **Frontend**: React 19, TypeScript, Vite.
- **Estilização e UI**: TailwindCSS 4 via `@tailwindcss/vite` e Lucide React (ícones).
- **Gráficos 3D**: Three.js (Átomo de Bohr).
- **Leitura/Geração de QR Code**: jsqr e qrcode.react.
- **Backend & Serverless (API)**: Express.js (dev/local) e Netlify Functions (prod) integrados ao `@google/genai` (Gemini API).
