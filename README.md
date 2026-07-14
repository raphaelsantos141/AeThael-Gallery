# AeThael Gallery

Galeria estática que reúne, em um só lugar, os prompts de imagens de IA postados por **Prompt・AeThaelメ** no TikTok ([@eutjoliveira2](https://www.tiktok.com/@eutjoliveira2)).

Ele costuma publicar os prompts nos comentários de cada vídeo — e garimpar comentário por comentário não é muito prático. Este projeto organiza tudo em um grid navegável, com busca visual e cópia de prompt em um clique.

🔗 **[Ver site ao vivo](https://aethael-gallery.vercel.app)** <!-- troque pelo link do deploy -->

## Funcionalidades

- 🖼️ Grid responsivo com carregamento incremental (infinite scroll)
- 🔍 Visualização em tela cheia (lightbox) com navegação por setas, teclado e swipe
- 📋 Cópia do prompt com um clique, direto no card ou na tela cheia
- 📱 Totalmente responsivo, com ajustes específicos para mobile
- 🌓 Visual escuro, editorial, com tipografia serifada + monoespaçada

## Stack

- HTML, CSS e JavaScript puros (vanilla) — sem frameworks, sem build step
- Fontes: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Inter](https://fonts.google.com/specimen/Inter) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), via Google Fonts

## Estrutura do projeto

```
.
├── index.html      # Estrutura da página
├── style.css       # Estilos (tema escuro, grid, lightbox, responsivo)
├── script.js       # Lógica da galeria (scroll infinito, lightbox, copiar prompt)
└── data.js         # Dados: lista de imagens + prompts
```

## Adicionando novos prompts

Os itens da galeria ficam em `data.js`, em um array `ITEMS`. Cada item segue este formato:

```js
{
  image: "caminho-ou-url-da-imagem.jpg",
  prompt: "texto do prompt usado para gerar a imagem"
}
```

Basta adicionar um novo objeto ao array para o item aparecer na galeria.

## Rodando localmente

Como é um site 100% estático, não precisa de instalação nem build. Basta servir a pasta com qualquer servidor HTTP simples, por exemplo:

```bash
npx serve .
# ou
python3 -m http.server
```

Depois é só abrir `http://localhost:<porta>` no navegador.

## Créditos

- **Prompts:** [Prompt・AeThaelメ](https://www.tiktok.com/@eutjoliveira2) — todos os prompts pertencem a ele. Este é um projeto de fã, sem afiliação oficial.
- **Design & desenvolvimento:** [Raphael Augusto](https://raphaelaugusto.vercel.app) — [@raphael.adesign](https://www.instagram.com/raphael.adesign)

## Licença

Este repositório contém apenas o código do site. Os prompts exibidos são de autoria de Prompt・AeThaelメ; consulte-o antes de redistribuir esse conteúdo separadamente.
