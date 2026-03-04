# Desafio 6° Ano - Game de Perguntas e Respostas

Um jogo de quiz educativo e interativo desenvolvido especialmente para alunos do 6° ano. O "Desafio do Conhecimento" permite que até 3 equipes compitam entre si respondendo a perguntas de diversas categorias com um limite de tempo. Ideal para dinâmicas em sala de aula, gincanas escolares ou diversão em grupo.

## 🎮 Funcionalidades

*   **Modo Multiplayer Local:** Jogue com 1, 2 ou até 3 equipes no mesmo dispositivo.
*   **Personalização de Equipes:** Escolha o nome e a cor (vermelho, azul, amarelo, roxo ou verde) de cada equipe para facilitar a identificação.
*   **Tempo Configurável:** Defina o limite de tempo para responder às perguntas (10s, 15s, 20s, 25s ou 30s).
*   **Sistema de Pontuação:** As equipes ganham pontos ao acertar as respostas dentro do tempo limite.
*   **Temas Diversificados:** Perguntas adequadas ao nível do 6° ano, abordando diferentes disciplinas (história, geografia, ciências, etc.).
*   **Interface Amigável e Responsiva:** Design limpo, colorido e fácil de usar.
*   **Ranking Final:** Tela de fim de jogo exibindo a classificação final das equipes.

## 🚀 Como Executar o Jogo

O jogo é uma aplicação web estática baseada em HTML, CSS e JavaScript puro (Vanilla JS). Não é necessário instalar nenhum servidor complexo para jogar no navegador.

### Opção 1: Via Navegador (Browser)
1.  Faça o download ou clone este repositório.
2.  Abra a pasta do projeto e dê um duplo clique no arquivo `index.html`.
3.  O jogo será aberto no seu navegador padrão e já estará pronto para uso.

### Opção 2: Como Aplicativo Desktop (Electron)
Se o projeto possuir os arquivos do Electron configurados (como `main.js` e `package.json`):
1.  Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu computador.
2.  Abra o terminal na pasta do projeto.
3.  Instale as dependências executando:
    ```bash
    npm install
    ```
4.  Inicie o jogo executando:
    ```bash
    npm start
    ```

## 🛠️ Tecnologias Utilizadas

*   **HTML5:** Estrutura das páginas.
*   **CSS3:** Estilização, layout e animações.
*   **JavaScript (ES6):** Lógica do jogo, controle de estado, temporizador e manipulação do DOM.
*   **Electron (Opcional):** Para empacotar o jogo como um aplicativo de desktop (`.exe`).

## 📁 Estrutura do Projeto

*   `index.html`: Arquivo principal da interface do usuário.
*   `styles.css`: Arquivo com todos os estilos visuais.
*   `script.js`: Contém a lógica principal do jogo (controle de turnos, temporizador, pontuação).
*   `questions.js`: Banco de dados das perguntas, organizadas por categorias.
*   `main.js` / `package.json`: Arquivos de configuração caso o jogo seja executado via Electron.

## ✍️ Como Adicionar/Editar Perguntas

Para modificar o banco de perguntas, basta editar o arquivo `questions.js`. Siga o formato existente:

```javascript
{
    question: "Qual a capital do Brasil?",
    options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
    answer: 2, // Índice da resposta correta no array 'options' (iniciando em 0)
    category: "Geografia",
    difficulty: "Fácil"
}
```
