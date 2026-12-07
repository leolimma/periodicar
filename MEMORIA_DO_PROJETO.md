# 🧠 MEMÓRIA DE PROJETO E DIRETRIZES DE PRESERVAÇÃO
## Projeto: ELEMENTALPRO (Tabela Periódica Interativa & QR Code)

> **AVISO CRÍTICO PARA DESENVOLVEDORES E AGENTES DE IA:**  
> Este documento é a **Memória Oficial do Projeto**. Ele detalha todas as funcionalidades já construídas, a árvore de dependências, os contratos de dados, a arquitetura de estado e o **Manual de Não-Regressão**.  
> **Nenhuma alteração futura deve quebrar, sobrescrever ou desconfigurar as funções listadas como CONCLUÍDAS.**

---

## 1. Visão Geral da Arquitetura

O **ELEMENTALPRO** é um Progressive Web App (PWA) de alta fidelidade desenvolvido com React 19, TypeScript e Vite. O sistema combina visualização interativa da Tabela Periódica, modelos atômicos 3D (Three.js), integração multimídia com YouTube como página principal do elemento, leitura/geração de QR Codes com direcionamento por URL e Inteligência Artificial generativa (Google Gemini).

*(Nota histórica: Recursos de Realidade Aumentada com avatares 3D sobre a câmera foram removidos intencionalmente para manter o foco em QR Codes que direcionam diretamente para a página e vídeo de cada elemento.)*

### Stack Tecnológico Homologado:
- **Frontend Core**: React 19 (`^19.0.1`), TypeScript (`~5.8.2`), Vite (`^6.2.3`)
- **Estilização**: TailwindCSS v4 (`^4.1.14`) via `@tailwindcss/vite`
- **Renderização 3D**: Three.js (`^0.185.1`) + `@types/three` (`^0.185.3`) no `BohrAtom3D.tsx`
- **Visão Computacional & QR**: `jsqr` (`^1.4.0`) para decodificação contínua de QR Codes em vídeo WebRTC
- **Geração de QR Code**: `qrcode.react` (`^4.2.0`)
- **Ícones & UI**: `lucide-react` (`^0.546.0`), animações CSS customizadas em `src/index.css`
- **Backend / Serverless**:
  - Dev/Full Server: Express 4 (`server.ts`) via `tsx`
  - Prod/Serverless: Netlify Functions (`netlify/functions/api.ts`)
  - SDK IA: `@google/genai` (`^2.4.0`) modelo `gemini-3.6-flash`
- **PWA**: Service Worker (`public/sw.js`) e Web App Manifest (`public/manifest.json`)

---

## 2. Mapa de Funcionalidades Concluídas (Status: 100% Homologado)

| Módulo / Funcionalidade | Arquivo Principal | Status | O que faz / Responsabilidade |
| :--- | :--- | :--- | :--- |
| **Tabela Periódica 18C (Clássica)** | `src/components/PeriodicTable.tsx` | ✅ Concluído | Grid CSS de 18 colunas com posicionamento exato de períodos 1-7 e linhas separadas para Lantanídeos (57-71) e Actinídeos (89-103). |
| **Visualização em Cards Touch** | `src/components/PeriodicTable.tsx` | ✅ Concluído | Grid responsivo de cards otimizados para toque em telas móveis. |
| **Visualização por Famílias** | `src/components/PeriodicTable.tsx` | ✅ Concluído | Agrupamento dos elementos pelas 10 categorias químicas com badges e contagens. |
| **Filtros e Busca em Tempo Real** | `src/components/PeriodicTable.tsx` | ✅ Concluído | Busca por Nome, Símbolo ou Número Atômico; Filtro por Estado Físico (Sólido, Líquido, Gás, Sintético); Filtro por Categoria. |
| **Preview Card ao Passar o Mouse** | `src/components/PeriodicTable.tsx` | ✅ Concluído | Card flutuante no canto inferior direito para telas desktop com resumo imediato. |
| **Modal de Detalhes do Elemento** | `src/components/ElementDetailModal.tsx` | ✅ Concluído | Drawer responsivo com aba principal padrão **`video`** (Vídeo YouTube), além de `info` (Propriedades + Bohr 3D) e `qr` (QR Code + link copiável). |
| **Átomo de Bohr em 3D** | `src/components/BohrAtom3D.tsx` | ✅ Concluído | Modelo 3D interativo Three.js com núcleo (prótons e nêutrons) e elétrons orbitando em até 7 camadas esféricas conforme a configuração eletrônica real. |
| **Player e Busca Multimídia** | `src/components/YouTubeElementVideo.tsx` | ✅ Concluído | Player incorporado YouTube com links diretos para Periodic Videos e canais brasileiros de química. |
| **Roteamento & Parsing de QR Code** | `src/utils/elementQR.ts` & `src/App.tsx` | ✅ Concluído | Gera URL canônica (`/?element=<n>`) para cada QR Code e interpreta URLs (`?element=`, `/element/`), formato legado (`ELEMENT:n`) ou símbolo/número diretamente. |
| **Leitor de QR Code (Câmera + Simulador)** | `src/components/QRScanner.tsx` | ✅ Concluído | Feed WebRTC analisado via `jsQR` em canvas oculto. Ao detectar um QR válido, fecha a câmera e direciona imediatamente para a página do elemento na aba de vídeo. |
| **Galeria de Cartas QR Imprimíveis** | `src/components/QRGalleryModal.tsx` | ✅ Concluído | Lista completa de cartas com QR Code de URL direta, acionamento de impressão (`window.print()`) e botão para abrir a página/vídeo do elemento. |
| **Professor Quântico (Chatbot IA)** | `src/components/AIChemistModal.tsx` | ✅ Concluído | Chat com respostas do modelo `gemini-3.6-flash`, perguntas sugeridas e layout adaptável. |
| **API Gemini Local & Netlify** | `server.ts` & `netlify/functions/api.ts` | ✅ Concluído | Rota `POST /api/ai/chemistry` com fallback elegante caso a chave não esteja configurada. |
| **Menu Inferior Mobile** | `src/components/MobileBottomNav.tsx` | ✅ Concluído | Barra de navegação fixa inferior com 4 abas: Tabela, Ler QR, Cartas QR e Prof. IA. |
| **Instalação PWA & Suporte Offline** | `public/sw.js` & `public/manifest.json` | ✅ Concluído | Notificação e botão para instalação PWA, cache estático e Service Worker ativo (`tabela-periodica-v2`). |
| **Modal Informativo "Sobre"** | `src/components/AboutModal.tsx` | ✅ Concluído | Informações sobre o ElementalPro e suas tecnologias. |

---

## 3. Contratos de Dados & Tipagem Fundamental (`src/types.ts`)

O arquivo [types.ts](file:///c:/Users/Cleuton/Documents/GitHub/periodicar/src/types.ts) define o contrato canônico do sistema. **Qualquer novo campo adicionado deve ser opcional (`?`) para não quebrar a base de 118 elementos.**

```typescript
export type ElementCategory = 
  | 'nao-metal'
  | 'gas-nobre'
  | 'metal-alcalino'
  | 'metal-alcalino-terroso'
  | 'semimetal'
  | 'halogenio'
  | 'metal-transicao'
  | 'outro-metal'
  | 'lantanideo'
  | 'actinideo';

export type ElementPhase = 'solido' | 'liquido' | 'gas' | 'sintetico';

export interface ChemicalElement {
  number: number;
  symbol: string;
  name: string;
  latinName?: string;
  category: ElementCategory;
  atomicMass: number;
  period: number;
  group: number; // 1 a 18 (0 para linhas de lantanídeos/actinídeos)
  block: 's' | 'p' | 'd' | 'f';
  phase: ElementPhase;
  electronConfiguration: string;
  electronsPerShell: number[];
  electronegativity?: number;
  density?: number;
  meltingPoint?: number;
  boilingPoint?: number;
  discoveryYear?: string | number;
  discoveredBy?: string;
  summary: string;
  applications: string[];
  safetyInfo?: string;
  youtubeVideoId: string;
  characterName?: string;
  characterPersonality?: string;
  characterColor?: string;
}
```

---

## 4. Estrutura de Arquivos e Responsabilidades

```
periodicar/
├── .env.example              # Documentação das variáveis de ambiente (GEMINI_API_KEY, APP_URL)
├── DOCUMENTACAO.md           # Visão geral de alto nível
├── MEMORIA_DO_PROJETO.md     # ESTE ARQUIVO: Memória e regras de preservação
├── index.html                # Ponto de entrada SPA, links do PWA e meta viewport
├── metadata.json             # Permissões do Google AI Studio (Câmera + Gemini)
├── netlify.toml              # Configurações de build e redirects para Netlify
├── package.json              # Dependências e scripts
├── server.ts                 # Servidor local Express + integração Vite + Gemini API
├── tsconfig.json             # Configuração TypeScript
├── vite.config.ts            # Configuração Vite com Tailwind v4 e React
├── netlify/
│   └── functions/
│       └── api.ts            # Serverless function do Gemini em produção no Netlify
├── public/
│   ├── manifest.json         # Manifesto PWA
│   ├── sw.js                 # Service Worker para cache e PWA
│   ├── pwa-192.svg / .png    # Ícones PWA
│   ├── pwa-512.svg / .png    # Ícones PWA
│   └── apple-touch-icon.png  # Ícone para dispositivos iOS
└── src/
    ├── App.tsx               # Orquestrador central de estado e sincronização de URL (?element=)
    ├── index.css             # Diretivas do Tailwind e animações (@keyframes)
    ├── main.tsx              # Inicialização do React e registro do Service Worker
    ├── types.ts              # Definições de tipos TypeScript
    ├── utils/
    │   └── elementQR.ts      # Geração de URL e parser universal de QR Codes de elementos
    ├── data/
    │   └── elements.ts       # Base de dados dos 118 elementos e getFullElementList()
    └── components/
        ├── AboutModal.tsx        # Modal com histórico e detalhes do app
        ├── AIChemistModal.tsx    # Chatbot com Professor Quântico (Gemini)
        ├── BohrAtom3D.tsx        # Modelo atômico 3D de Bohr
        ├── ElementDetailModal.tsx# Detalhes do elemento (Vídeo como principal, Propriedades, QR Code)
        ├── Header.tsx            # Cabeçalho da aplicação (desktop & branding)
        ├── MobileBottomNav.tsx   # Barra de navegação inferior mobile (Tabela, Ler QR, Cartas QR, Prof. IA)
        ├── PeriodicTable.tsx     # Tabela periódica com 3 modos de visualização
        ├── QRGalleryModal.tsx    # Galeria de cartas QR para impressão e acesso ao vídeo
        ├── QRScanner.tsx         # Leitor de QR Code pela câmera + simulador
        └── YouTubeElementVideo.tsx # Player e busca de vídeos educativos
```

---

## 5. Regras de Ouro para Preservação e Não-Regressão

Ao realizar qualquer nova alteração, adição ou refatoração no projeto, siga estritamente as diretrizes abaixo:

### ⚠️ Regra 1: Preservação da Tabela 18 Colunas (`PeriodicTable.tsx`)
1. **Lógica de Grid**:
   - Os elementos 57 a 71 (Lantanídeos) e 89 a 103 (Actinídeos) **não ficam no grid principal**. Eles são posicionados obrigatoriamente nas linhas 9 e 10 através de `getGridPositionStyle()`.
   - Nas posições `gridRow: 6, gridColumn: 3` e `gridRow: 7, gridColumn: 3`, existem tiles marcadores (`57-71 La-Lu` e `89-103 Ac-Lr`). **Nunca remova esses marcadores**, pois eles mantêm o layout padrão da IUPAC.
2. **Modos de Exibição**:
   - Não remova os seletores `classic`, `cards` e `families`. Usuários em celulares dependem do modo `cards` ou `families` quando não desejam deslizar horizontalmente o grid de 18 colunas.

### ⚠️ Regra 2: Fluxo de QR Code e Página Principal de Vídeo (`elementQR.ts`, `ElementDetailModal.tsx`, `QRScanner.tsx`, `QRGalleryModal.tsx`)
1. **Aba Principal Padrão**:
   - O `ElementDetailModal.tsx` **deve sempre abrir na aba `'video'`** (inclusive ao trocar de elemento via URL ou leitura de QR).
2. **Formato de QR Code com URL + Compatibilidade Retroativa**:
   - Os QR Codes gerados em `ElementDetailModal` e `QRGalleryModal` usam `getElementQRUrl(element.number)` (`${origin}/?element=${number}`) para funcionar tanto na câmera nativa do celular quanto no leitor interno.
   - O parser `parseElementFromQR` deve manter compatibilidade com URLs (`?element=`, `/element/`), formato legado (`ELEMENT:1`) e símbolo/número diretos.
3. **Liberação de Câmera (`QRScanner.tsx`)**:
   - Sempre encerrar as tracks do `MediaStream` via `streamRef` ao detectar um QR Code ou fechar o leitor, evitando câmera presa em background.
   - Manter o Simulador de QR Code acessível quando não houver câmera disponível.

### ⚠️ Regra 3: Ciclo de Vida Three.js e Descarte de Recursos (`BohrAtom3D.tsx`)
1. **Limpeza de Memória (`dispose`)**:
   - `BohrAtom3D.tsx` cria instâncias WebGL. O hook `useEffect` **deve obrigatoriamente conter a limpeza** (`cancelAnimationFrame`, remoção do canvas do DOM e `renderer.dispose()`).

### ⚠️ Regra 4: Compatibilidade de Inteligência Artificial (`server.ts` & Netlify)
1. **Dupla Implementação da Rota `/api/ai/chemistry`**:
   - Em desenvolvimento local, a rota roda no Express (`server.ts`).
   - Em produção no Netlify, a rota roda via serverless function (`netlify/functions/api.ts`) através do redirect no `netlify.toml`.
   - Se mudar o prompt do sistema ou a versão do modelo Gemini, **atualize simultaneamente os dois arquivos**.
2. **Fallback Gracioso**:
   - Quando `GEMINI_API_KEY` não está configurada, a API **não deve dar crash (500)**; ela devolve HTTP 200 com mensagem amigável instruindo o usuário a definir a chave.

### ⚠️ Regra 5: Experiência Mobile & Responsividade PWA
1. **Navegação Inferior vs Header**:
   - Em telas móveis (`md:hidden`), os botões de ação do topo são ocultados e a navegação ocorre exclusivamente pela `MobileBottomNav.tsx`.
   - O container principal possui `pb-20 md:pb-0` para não ficar sobreposto pela barra de navegação inferior.
2. **Gavetas Deslizantes (Bottom Sheets)**:
   - Modais em mobile abrem a partir do fundo da tela (`items-end sm:items-center` e animação `animate-slide-up`). Não force centralização rígida em telas pequenas.

---

## 6. Checklist de Validação Pré-Commit (Garantia de Qualidade)

Antes de concluir qualquer tarefa futura neste repositório, certifique-se de validar os seguintes pontos:

- [ ] **Tabela Periódica**: Abrir no modo Clássico, Cards e Famílias; filtrar por "Gás" e buscar "H"; limpar filtros.
- [ ] **Acesso Direto por URL**: Acessar `/?element=6` no navegador e confirmar que o modal de Carbono abre automaticamente na aba **Vídeo YouTube**.
- [ ] **Modal de Detalhes**: Clicar em um elemento e verificar se a aba inicial é **Vídeo YouTube**, e se **Propriedades** (com Bohr 3D) e **QR Code** (com botão Copiar e Assistir Vídeo) funcionam normalmente.
- [ ] **Leitor de QR Code**: Abrir "Ler QR Code" e testar o "Simulador de QR Code" clicando em um elemento para confirmar o direcionamento para a página do elemento na aba de vídeo.
- [ ] **Professor Quântico**: Abrir o chat e enviar uma pergunta (ou clicar nas sugestões) para validar o endpoint `/api/ai/chemistry`.
- [ ] **Cartas QR**: Abrir a galeria de cartas, testar a busca, o botão "Abrir Página & Vídeo" e o botão de imprimir.
- [ ] **PWA / Service Worker**: Verificar se o console não acusa erros no registro do `sw.js`.
