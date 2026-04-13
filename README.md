# 🦸‍♂️ Duelo de Super-Heróis - Web Mobile

Este projeto é uma aplicação web interativa desenvolvida como parte das atividades práticas da disciplina de **Web Mobile** no curso de **Análise e Desenvolvimento de Sistemas** da **Universidade Presbiteriana Mackenzie**.

O objetivo da atividade foi colocar em prática conceitos de consumo de APIs externas, manipulação dinâmica do DOM (Document Object Model) e design responsivo para dispositivos móveis.

---

## 📝 Sobre o Projeto

A aplicação consiste em um simulador de batalhas entre personagens do universo dos quadrinhos. Ao carregar a página ou atualizá-la, o sistema busca dados de centenas de heróis e vilões, sorteia dois competidores de forma aleatória e realiza uma comparação baseada em suas estatísticas de poder.

### Principais Funcionalidades:
* **Consumo de API:** Integração com a [SuperHero API](https://akabab.github.io/superhero-api/api/) para obtenção de dados reais (nomes, imagens e atributos).
* **Lógica de Sorteio:** Algoritmo que garante a seleção aleatória de dois personagens distintos a cada acesso.
* **Barras de Poder Dinâmicas:** Exibição visual dos atributos (Inteligência, Força, Velocidade e Combate) através de barras de progresso coloridas, cujas larguras são definidas proporcionalmente aos dados da API.
* **Cálculo de Vitória:** Lógica que soma todos os *powerstats* de cada herói para determinar e exibir o vencedor da rodada.
* **Interface Responsiva:** Layout adaptável para diferentes tamanhos de tela, garantindo uma boa experiência tanto em desktops quanto em dispositivos mobile.

---

## 🚀 Tecnologias Utilizadas

* **HTML5:** Estrutura da página.
* **CSS3:** Estilização, layout Flexbox e animações de barras de poder.
* **JavaScript (ES6+):** Lógica da aplicação, uso de `Fetch API` para requisições assíncronas (`async/await`) e manipulação de elementos HTML.
* **SuperHero API:** Fonte de dados para os personagens.

---

## 🛠️ Como Executar o Projeto

Como o projeto foi desenvolvido com tecnologias front-end nativas, não é necessário instalar dependências:

1.  Clone este repositório ou baixe os arquivos.
2.  Abra o arquivo `index.html` em qualquer navegador moderno.
3.  Atualize a página (F5) para gerar um novo duelo aleatório.

---

## 👤 Desenvolvedor

**Vinicius Oliveira** Estudante de Análise e Desenvolvimento de Sistemas – Universidade Presbiteriana Mackenzie.  
---
*Este projeto tem fins estritamente acadêmicos.*