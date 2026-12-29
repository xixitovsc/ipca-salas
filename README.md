# IPCA Salas

Protótipo web de reserva de salas, feito em grupo para o IPCA.

Permite a um utilizador ver as salas livres, reservar uma e cancelar as suas reservas, sem que duas reservas ocupem a mesma sala à mesma hora.

## Funcionalidades

- Login simulado com utilizadores de teste
- Lista de salas com nome e capacidade
- Disponibilidade de cada sala por data e horário
- Criação de reservas, com validação de horários e de sobreposições
- Lista das reservas do próprio utilizador, com cancelamento
- Utilização em computador e telemóvel

## Como abrir a aplicação

Não é preciso instalar nada nem ter servidor.

1. Descarregar o repositório: botão **Code → Download ZIP**, e extrair a pasta.
2. Abrir o ficheiro `index.html` num browser atual (Chrome ou Firefox).
3. Entrar com um dos utilizadores de teste.

## Utilizadores de teste

| Utilizador | Palavra-passe | Nome mostrado |
|---|---|---|
| `ana` | `teste123` | Ana Teste |
| `rui` | `teste123` | Rui Teste |

São dados fictícios, definidos em `js/dados.js`.

## Tecnologias

- HTML, CSS e JavaScript, sem bibliotecas externas
- `localStorage` do browser para guardar a sessão e as reservas

## Estrutura do projeto

```
ipca-salas/
├── index.html              Página de login
├── salas.html              Lista de salas, disponibilidade e reserva
├── minhas-reservas.html    Reservas do utilizador e cancelamento
├── css/
│   └── style.css           Estilos de todas as páginas
└── js/
    ├── dados.js            Salas, utilizadores e funções das reservas
    ├── sessao.js           Início e fim de sessão
    ├── login.js            Formulário de login
    ├── salas.js            Lista de salas
    ├── reservar.js         Disponibilidade, criação e validação de reservas
    └── minhas-reservas.js  Ver e cancelar reservas próprias
```

## Limitações

- **O login é simulado.** As palavras-passe estão no código, o que não seria aceitável numa aplicação real.
- **Os dados ficam só no browser.** As reservas são guardadas no `localStorage`, por isso só existem no browser e no computador onde foram criadas. Outro utilizador, noutro computador, não as vê.
- **Não há servidor nem base de dados.** Ficaram fora do âmbito do protótipo. Numa versão real, as reservas seriam guardadas num servidor com base de dados, para serem partilhadas entre todos.

## Equipa

| Elemento | Responsabilidades |
|---|---|
| Francisco | Login, lista de salas e versão para telemóvel; GitHub e README |
| Luís | Disponibilidade, criação e validação de reservas; quadro Kanban e Sprints |
| Bruno | As minhas reservas e cancelamento; dados e casos de teste; junção do relatório |

## Forma de trabalho

- O trabalho está dividido em dois Sprints, acompanhados no quadro Kanban do GitHub Projects.
- Cada tarefa é uma Issue, desenvolvida numa branch própria.
- Todo o código entra na `main` por Pull Request, aprovado por outro elemento do grupo.

## Ferramentas externas

Parte do planeamento e do código foi preparada com apoio do Claude (IA) e revista pelo grupo, como pede o enunciado.
