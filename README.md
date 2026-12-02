# Roleta Dourada

[![Deploy na Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://roleta-dourada-tmz7.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![LESS](https://img.shields.io/badge/LESS-1D365D?style=for-the-badge&logo=less&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Grunt](https://img.shields.io/badge/Grunt-1.6.1-FBA919?style=for-the-badge&logo=grunt&logoColor=black)

Simulador de roleta europeia com tema pirata, giros livres e apostas com fichas fictícias. A bola desacelera até a casa sorteada, e o jogo calcula os pagamentos e registra os resultados. O menu **Som** controla a trilha e os efeitos separadamente.

![Demonstração animada da Roleta Dourada](docs/preview.gif)

## Tecnologias

**HTML5, LESS e JavaScript** compõem a interface responsiva e a lógica do jogo. **Canvas 2D** anima a roleta, e a **Web Audio API** gera os efeitos sonoros. O **Grunt** automatiza o build e usa o **Terser** para minificar o JavaScript.

## Executar localmente

Abra `dist/index.html` no navegador para jogar. Após editar o projeto, recompile na raiz.

```sh
npm ci
npm run build
```

Tipografia IM Fell English SC sob a [SIL Open Font License](src/media/OFL.txt).
