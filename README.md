# EG BARBER — Site oficial

Landing page em HTML, CSS e JavaScript puro. Não precisa instalar nada.

## Como abrir no computador
Dê dois cliques em `index.html`. O site abre no navegador.

## Estrutura
```
eg-barber/
├── index.html        → conteúdo (textos, seções, preços)
├── style.css         → visual (cores, fontes, espaçamentos)
├── script.js         → links do WhatsApp e do Maps, menu, galeria e animações
├── .nojekyll         → necessário para o GitHub Pages
└── assets/img/       → logo e fotos
```

## Trocar WhatsApp, mensagem ou localização
Abra `script.js`. No topo fica o bloco `CONFIG`:

| Campo             | O que é                                                    |
|-------------------|------------------------------------------------------------|
| `whatsappNumber`  | Número só com dígitos: 55 + DDD + número                    |
| `whatsappLabel`   | Número como aparece escrito na tela                         |
| `whatsappMessage` | Mensagem que já vem escrita na conversa                     |
| `mapsUrl`         | Link do Google Maps usado no botão "Como chegar"            |
| `mapsEmbedUrl`    | Endereço do mapa que aparece incorporado na página          |

Ao mudar um valor ali, todos os botões do site passam a usar o valor novo.
A codificação da mensagem (acentos, espaços) é feita automaticamente.

## Preencher os preços
Em `index.html`, procure por `R$ --,--` (são 5, um por serviço) e troque pelo valor.
Exemplo: `<span class="price__value">R$ 35,00</span>`

## Editar textos
Todos os textos estão no `index.html`, separados por comentários
(`1. CABEÇALHO`, `2. HERO`, `3. SERVIÇOS`...). Basta editar o texto entre as tags.

## Trocar ou adicionar fotos
1. Coloque a foto em `assets/img/` (de preferência `.webp` ou `.jpg`, até ~1600 px de largura).
2. **Galeria:** em `index.html`, na seção `5. GALERIA`, copie um bloco
   `<figure class="gallery__item">…</figure>` e troque nele:
   - `data-full` e `src` → caminho da nova foto
   - `alt` → descrição da foto (importante para acessibilidade e Google)
   - `data-caption` e o texto do `figcaption` → legenda
3. **Sobre nós:** troque o `src` das duas imagens dentro de `about__media`.
   Fotos do ambiente da barbearia funcionam muito bem aqui.
4. **Logo:** substitua `assets/img/logo-eg-barber.webp` mantendo o mesmo nome.

> As fotos enviadas têm resolução pequena (cerca de 400 px). Para o site ficar ainda
> mais nítido, vale substituí-las por versões maiores das mesmas fotos ou por fotos novas.

## Redes sociais
No rodapé (`8. RODAPÉ`), troque `href="#"` pelo link do perfil e apague `is-empty`
da classe do ícone. Ex.: `<a href="https://instagram.com/seuperfil" class="social" ...>`

## Cores
No começo de `style.css`, no bloco `:root`, ficam todas as cores do site.

## Publicar grátis no GitHub Pages
1. Crie uma conta em github.com e clique em **New repository** (ex.: `eg-barber`), deixe **Public**.
2. Clique em **uploading an existing file** e arraste **todo o conteúdo** desta pasta
   (index.html, style.css, script.js, .nojekyll e a pasta assets). Clique em **Commit changes**.
3. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
4. Em 1 a 2 minutos o site estará em `https://SEU-USUARIO.github.io/eg-barber/`.

Dica: depois de publicar, troque em `index.html` a linha `og:image` pelo endereço completo
(ex.: `https://SEU-USUARIO.github.io/eg-barber/assets/img/og-image.jpg`) para a prévia
aparecer bonita quando o link for compartilhado no WhatsApp.
