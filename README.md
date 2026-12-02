# Roleta Dourada

Simulador de roleta europeia com tema pirata para um jogador, com giro livre, apostas com fichas fictícias e histórico de resultados. A roda e a bola giram em sentidos opostos até a casa sorteada. A mesa permite apostar em números, cores, dúzias, colunas, paridade e intervalos.

## Executar localmente

Abra `dist/index.html` diretamente no navegador para jogar. Para recompilar após editar o projeto, execute estes comandos na raiz.

```sh
npm ci
npm run build
```

O Grunt compila `src/styles.less` para `dist/assets/styles.css`, minifica os scripts em `dist/assets/roulette.min.js` e copia o HTML e os recursos para `dist/`. O menu Som controla a trilha e os efeitos de forma independente.

## Publicar na Vercel

Importe o repositório no painel da Vercel e use a branch `main`. O arquivo `vercel.json` configura a instalação com `npm ci`, o build com `npm run build` e a publicação da pasta `dist/`.

## Arte e tipografia

O mapa e os personagens vieram das referências fornecidas para o projeto. A fonte IM Fell English SC é distribuída sob a [SIL Open Font License](src/media/OFL.txt).
