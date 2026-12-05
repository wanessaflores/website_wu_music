# AGENTS.md — WU Music Website

Guia técnico e definições do projeto para agentes de desenvolvimento e manutenção.

## Visão geral

- **Projeto:** WU Music (`website_wu_music`)
- **URL oficial (produção):** https://wu-music.netlify.app/
- **Repositório:** https://github.com/wanessaflores/website_wu_music
- **Stack:** Site estático puro — HTML5, CSS3 e JavaScript Vanilla (sem bundler, framework ou etapa de build).

## Arquitetura e arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Documento principal (`lang="pt-BR"`), meta tags de viewport (`viewport-fit=cover`), favicon (`logo.jpeg`), palco central (`.stage`), `<audio id="soundtrack">` e `<button id="audio-toggle">`. |
| `styles.css` | Layout fullscreen sem scroll (`100dvh`, `overflow: hidden`), dimensionamento fluido da logo via `clamp()`, animação 3D no eixo Y (`@keyframes spin-axis`) e posicionamento fixo do botão de áudio. |
| `script.js` | Gerenciamento do `<audio>` em loop: tentativa de autoplay imediato, fallback na primeira interação (`pointerdown` / `keydown`) quando bloqueado pelo navegador e alternância play/pause via botão. |
| `logo.jpeg` | Imagem da logo (600×600, fundo branco `#ffffff` integrado ao background da página). |
| `soundtrack.mp3` | Faixa de áudio reproduzida em loop contínuo. |
| `netlify.toml` | Define `[build] publish = "."` para publicação direta da raiz no Netlify. |

## Definições técnicas

1. **Animação da logo (`styles.css`)**
   - A rotação ocorre no eixo vertical (`rotateY(0deg)` → `rotateY(-360deg)`), no sentido horário.
   - A duração padrão é `--spin-duration: 60s` (1 minuto por volta completa), com `prefers-reduced-motion: reduce` desacelerando para `120s`.
   - A sombra inferior (`.logo-shadow`) é sincronizada pela animação `shadow-sync` com a mesma variável `--spin-duration`.

2. **Controle de áudio (`index.html`, `styles.css`, `script.js`)**
   - Elemento `#soundtrack` configurado com `autoplay`, `loop` e `preload="auto"`.
   - Botão `#audio-toggle` fixo no **canto superior direito** (`top` e `right` respeitando `env(safe-area-inset-*)`), visual cinza (`#e5e7eb`, borda `#d1d5db`, ícone `#374151`) e tamanho `48px` no desktop / `44px` em telas `<= 480px`.
   - Estado acessível mantido via `aria-pressed`, `aria-label` (`Pausar música` / `Tocar música`) e classe `.is-playing`.

3. **Responsividade**
   - Centralização via CSS Grid (`place-items: center`) em `.stage` usando `min-height: 100dvh` para evitar cortes pela barra de endereço em navegadores mobile.
   - Breakpoints específicos para mobile retrato (`max-width: 480px`) e mobile paisagem (`max-height: 500px` com `orientation: landscape`).

## Fluxo de desenvolvimento e deploy

- **Teste local:** servir a raiz com qualquer servidor estático (ex.: `python -m http.server 4173`).
- **Deploy:** o Netlify está integrado diretamente à branch `main` do GitHub. Todo `git push origin main` publica automaticamente em `https://wu-music.netlify.app/`.
- **Observação de ambiente (Windows):** caso o `git push` falhe por certificado de proxy usando `schannel`, utilize `-c http.sslBackend=openssl`. Não versionar `.netlify/` (já listado no `.gitignore`).
