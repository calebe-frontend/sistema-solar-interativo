# 🪐 Oito mundos — Os planetas do Sistema Solar

Dois projetos em HTML, CSS e JavaScript puros, sem dependências, que funcionam em celular, tablet, notebook e telas grandes.

## O que tem aqui

### 1. Oito mundos (`index.html`)
Site interativo sobre os oito planetas.

- Diâmetro, distância do Sol, duração do dia e do ano, luas e temperatura de cada planeta
- Esfera animada com rotação, brilho e transição entre planetas
- Gráfico de comparação de tamanhos
- Curiosidades sobre o Sistema Solar
- Navegação por teclado (setas) e suporte a movimento reduzido

### 2. Simulação do Sistema Solar (`sistema.html`)
Os oito planetas orbitando o Sol, com a Lua girando ao redor da Terra.

- Botão de pausar e retomar
- Controle de velocidade de 0,25x a 8x
- Toque em um planeta (ou no nome dele) para destacá-lo e exibir uma curiosidade
- Ajuste automático à tela, com painel ao lado em telas deitadas

## Estrutura

```
├── index.html     # site dos planetas (página principal)
├── sistema.html   # simulação do sistema solar
├── sistema.css
├── sistema.js
├── .nojekyll      # faz o GitHub Pages servir os arquivos como estão
├── .gitignore
├── LICENSE
└── README.md
```
## Fontes dos dados

NASA e União Astronômica Internacional. Valores aproximados e arredondados.

## Licença

Distribuído sob a licença MIT. Ver o arquivo [LICENSE](LICENSE).
