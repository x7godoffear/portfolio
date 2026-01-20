# Brainstorming de Design - Vitor Portfolio

<response>
<text>
<idea>
  **Design Movement**: Cyberpunk Minimalista / Dark Mode Premium
  **Core Principles**:
  1. **Imersão Profunda**: Fundo escuro profundo para destacar o conteúdo neon/vibrante.
  2. **Interatividade Sutil**: Elementos que reagem ao cursor e scroll, mas sem sobrecarregar.
  3. **Hierarquia Clara**: Uso de tipografia e cor para guiar o olhar do usuário.
  4. **Performance Visual**: Efeitos visuais impactantes (partículas, glow) otimizados.

  **Color Philosophy**:
  - Base: Preto profundo (#0a0a1a) e Dark Navy para profundidade.
  - Acento Principal: Roxo Elétrico (#A855F7) para transmitir criatividade e tecnologia (referência WhiteX).
  - Acento Secundário: Verde Neon (#22c55e) para elementos de sucesso/ação e links.
  - Texto: Branco (#f8fafc) e Cinza (#94a3b8) para legibilidade em alto contraste.
  - A escolha do roxo remete à sabedoria e mistério, enquanto o verde traz a energia de "sistema online/funcionando".

  **Layout Paradigm**:
  - **Bento Grid Assimétrico**: Para a seção de skills e projetos, fugindo do grid tradicional monótono.
  - **Hero Centralizado mas Expansivo**: Nome em destaque absoluto, com elementos flutuando ao redor.
  - **Seções Fluídas**: Transições suaves entre seções sem linhas duras de separação.

  **Signature Elements**:
  - **Glow Effects**: Botões e cards com brilho suave (box-shadow colorido) ao hover.
  - **Partículas de Fundo**: Canvas animado com estrelas/pontos conectando (referência WhiteX).
  - **Glassmorphism**: Cards com fundo semi-transparente e blur para profundidade.

  **Interaction Philosophy**:
  - "O código é vivo": Elementos respiram (animações sutis de pulso).
  - Feedback imediato: Cada clique ou hover tem uma resposta visual satisfatória.

  **Animation**:
  - Entrada: Fade-in com slide-up escalonado para elementos.
  - Scroll: Parallax suave em elementos de fundo.
  - Hover: Scale up leve e aumento de brilho.

  **Typography System**:
  - **Display**: 'Outfit' ou 'Space Grotesk' (Google Fonts) - Moderna, geométrica, tech.
  - **Body**: 'Inter' ou 'DM Sans' - Altamente legível, limpa.
  - **Code**: 'JetBrains Mono' ou 'Fira Code' para trechos de código ou termos técnicos.
</idea>
</text>
<probability>0.08</probability>
</response>

<response>
<text>
<idea>
  **Design Movement**: Neobrutalismo Tech
  **Core Principles**:
  1. **Contraste Extremo**: Preto e branco com cores primárias saturadas.
  2. **Bordas Rígidas**: Elementos com bordas grossas e sombras sólidas (hard shadows).
  3. **Tipografia Gigante**: Títulos ocupando grande parte da tela.
  4. **Honestidade Material**: Mostrar a estrutura, linhas de grade visíveis.

  **Color Philosophy**:
  - Base: Off-white (#f0f0f0) ou Preto Puro (#000000).
  - Acento: Roxo (#8b5cf6) e Amarelo (#facc15).
  - Intenção de ser ousado, direto e sem rodeios, refletindo a confiança de um dev sênior.

  **Layout Paradigm**:
  - **Grid Modular Exposto**: Linhas divisórias visíveis entre seções.
  - **Tipografia como Imagem**: Palavras grandes servindo como elementos gráficos.

  **Signature Elements**:
  - **Hard Shadows**: Sombras pretas sólidas deslocadas.
  - **Bordas Grossas**: Strokes de 2px ou 3px em tudo.
  - **Ícones Pixelados ou Geométricos**: Estilo retro-futurista.

  **Interaction Philosophy**:
  - Mecânica e Tátil: Botões que "afundam" visualmente ao clicar (transform translate).
  - Cursor personalizado grande.

  **Animation**:
  - Movimentos rápidos e lineares (sem easing suave).
  - Marquees (textos correndo) para skills.

  **Typography System**:
  - **Display**: 'Clash Display' ou 'Archivo Black'.
  - **Body**: 'Public Sans'.
</idea>
</text>
<probability>0.05</probability>
</response>

<response>
<text>
<idea>
  **Design Movement**: Glassmorphism Etéreo / Clean Future
  **Core Principles**:
  1. **Transparência e Luz**: Uso extensivo de blur e gradientes suaves.
  2. **Leveza**: Elementos flutuantes, sombras difusas coloridas.
  3. **Espaço Negativo**: Muito respiro entre elementos.
  4. **Gradientes Complexos**: Mesh gradients como fundo.

  **Color Philosophy**:
  - Base: Branco ou Cinza muito claro.
  - Acentos: Gradientes de Roxo para Azul Ciano.
  - Transmite modernidade, limpeza e sofisticação high-end.

  **Layout Paradigm**:
  - **Cards Flutuantes**: Tudo vive em "vidros" sobre um fundo abstrato.
  - **Alinhamento Central**: Foco na narrativa vertical.

  **Signature Elements**:
  - **Mesh Gradients**: Fundos coloridos e fluidos.
  - **Frosted Glass**: Efeito de vidro fosco em navbars e cards.
  - **Bordas Sutis**: Bordas brancas semi-transparentes para destacar o vidro.

  **Interaction Philosophy**:
  - Fluidez líquida: Tudo se move como se estivesse na água.

  **Animation**:
  - Morphing shapes no fundo.
  - Transições de página suaves (fade/blur).

  **Typography System**:
  - **Display**: 'Plus Jakarta Sans'.
  - **Body**: 'Inter'.
</idea>
</text>
<probability>0.03</probability>
</response>

# Decisão de Design

Vou seguir com a **Opção 1: Cyberpunk Minimalista / Dark Mode Premium**.

**Justificativa**:
- Alinha-se perfeitamente com a referência fornecida (WhiteX), que usa fundo escuro, partículas e acentos roxos.
- É o estilo preferido para portfólios de desenvolvedores (especialmente backend/fullstack e área de games/discord), transmitindo "hacker/coder" vibe de forma profissional.
- Permite destacar as cores das tecnologias e badges de skills.
- O contraste alto é excelente para legibilidade e impacto visual.

**Plano de Execução Visual**:
- **Fonte**: 'Outfit' (Títulos) + 'Inter' (Corpo).
- **Cores**: Background `#030712` (Gray 950), Primary `#9333ea` (Purple 600), Secondary `#22c55e` (Green 500).
- **Assets**: Gerar um background de partículas/estrelas ou nebulosa sutil para o Hero.
- **Componentes**: Cards com borda fina roxa/branca (alpha) e fundo preto com leve transparência.
