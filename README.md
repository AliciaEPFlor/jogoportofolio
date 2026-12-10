# JogoPortfólio — One Piece: Stardew Loguetown 2D 

## Sobre o projeto

O **JogoPortfólio** é uma experiência web interativa que combina a exploração de um cenário 2D inspirado em *One Piece* com a estética visual de *Stardew Valley*. O jogador controla Sabo e explora Loguetown, conversa com personagens e chega ao Going Merry, onde pode interagir com um computador de bordo para abrir o portfólio.

O projeto transforma a apresentação de um portfólio em uma pequena experiência de exploração, com cenário desenhado em Canvas, interface temática e controles para computador e dispositivos móveis.

## Funcionalidades

- Exploração 2D de Loguetown com movimentação do personagem.
- Cenários desenhados dinamicamente no Canvas, incluindo praça, avenida, lojas, porto e Going Merry.
- Interação com personagens e elementos do cenário.
- Sistema de diálogos com caixa visual inspirada em jogos RPG.
- Transição entre o mundo externo, a cabine do navio e a tela do computador de bordo.
- Janela `port.exe` que apresenta o portfólio em um `iframe`, com opção para abrir o site em outra aba.
- HUD com missão, localização, relógio do jogo e informações visuais.
- Guia de exploração com instruções sobre os locais e objetivos.
- Música/áudio gerado no navegador por meio da Web Audio API, com botão para ligar e desligar.
- Controles de teclado e controles touch para dispositivos móveis.
- Layout adaptável ao tamanho da janela.

## Tecnologias utilizadas

- **HTML5:** estrutura da interface.
- **CSS3:** estilos, painéis temáticos, botões, posicionamento e adaptação visual.
- **JavaScript (Vanilla):** lógica do jogo, movimentação, colisões, diálogos, interações, renderização e áudio.
- **Canvas 2D API:** desenho dos cenários e elementos do jogo.
- **Web Audio API:** geração de notas para o recurso de música.
- **Tailwind CSS via CDN:** classes utilitárias usadas na interface.
- **Google Fonts — Inter:** tipografia da interface.

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `one_piece_stardew_loguetown_2d_sabo.html` em um navegador atualizado.

O projeto é composto por um arquivo HTML que contém a estrutura, os estilos e o JavaScript. A conexão com a internet é necessária para carregar Tailwind CSS e a fonte Inter por seus CDNs.

## Controles

| Tecla / Controle | Ação |
|---|---|
| `W`, `A`, `S`, `D` | Movimentar o personagem |
| Setas direcionais | Movimentar o personagem |
| `E` ou `Espaço` | Interagir / avançar diálogo |
| `M` | Alternar música |
| `Esc` | Sair ou fechar a tela atual |
| Botões direcionais na tela | Movimentação em dispositivos móveis |
| Botão **Interagir [E]** no celular | Interagir com objetos e personagens |

## Roteiro de exploração

1. **Praça de Loguetown:** explore a praça e a área da plataforma de execução; converse com personagens e moradores.
2. **Avenida das lojas:** siga ao sul pelo arco de Loguetown e explore a avenida comercial.
3. **Porto:** encontre o Going Merry e atravesse a prancha para acessar o navio.
4. **Cabine:** entre na cabine do navio.
5. **Computador de bordo:** interaja com o computador para abrir a janela do portfólio.

O guia disponível dentro do jogo também apresenta esse percurso.

## Portfólio integrado

O computador de bordo abre o portfólio hospedado em:

- https://mypersonalportifolioonepiece.onrender.com

A janela oferece um botão para abrir o portfólio em uma nova aba. O endereço é configurado no HTML.

## Estrutura do projeto

```text
jogoport/
├── one_piece_stardew_loguetown_2d_sabo.html
└── README.md
```

## Observações

- É necessário utilizar um navegador moderno com suporte a Canvas 2D e Web Audio API.
- A música só começa após a interação do usuário com o botão correspondente, conforme as políticas de reprodução de áudio dos navegadores.
- O portfólio integrado depende de sua hospedagem estar disponível e permitir carregamento em `iframe`.
- O projeto não utiliza servidor ou banco de dados próprio para executar o jogo.

## Autoria

Projeto de portfólio web desenvolvido no contexto do curso Técnico em Desenvolvimento de Sistemas com a parceria de um desenvolvedor autonomo de jogos.
