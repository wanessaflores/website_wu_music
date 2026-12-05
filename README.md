# WU Music

Website oficial da **WU Music**, com a logo centralizada girando suavemente no próprio eixo e trilha sonora de fundo com controle de reprodução.

🌐 **Site oficial:** https://wu-music.netlify.app/

## Funcionalidades

- **Logo 3D centralizada:** animação contínua no eixo vertical (`rotateY`) em sentido horário com duração de 60 segundos e sombra sincronizada.
- **Trilha sonora automática:** reprodução em loop de `soundtrack.mp3`, iniciando automaticamente ao carregar a página (com fallback para iniciar no primeiro toque/clique caso o navegador bloqueie autoplay com áudio).
- **Controle de áudio:** botão cinza com ícone de caixa de som fixo no canto superior direito para alternar entre **Play** e **Pause**.
- **Design responsivo:** adaptado para desktop, mobile retrato e mobile paisagem usando `100dvh`, `clamp()` e `safe-area-inset`.

## Estrutura do projeto

- `index.html` — Estrutura HTML principal, favicon, elemento `<audio>` e botão de controle.
- `styles.css` — Estilização responsiva, animação 3D (`spin-axis` / `shadow-sync`) e posicionamento do botão no canto superior direito.
- `script.js` — Lógica de autoplay, fallback de primeira interação e alternância play/pause com acessibilidade (`aria-pressed` / `aria-label`).
- `logo.jpeg` — Logotipo da WU Music.
- `soundtrack.mp3` — Arquivo de áudio da trilha sonora em loop.
- `netlify.toml` — Configuração de publicação estática no Netlify (`publish = "."`).
- `AGENTS.md` — Documentação técnica e diretrizes do projeto para agentes de desenvolvimento.

## Publicação

O projeto é um site estático puro (HTML, CSS e JavaScript sem dependências de build) hospedado no **Netlify** com deploy automático integrado à branch `main` deste repositório no **GitHub**.
