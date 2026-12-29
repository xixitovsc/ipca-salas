// US02: lista de salas (Francisco)

// Sem sessão iniciada, volta para a página de login.
if (!utilizadorAtual()) {
  window.location.replace("index.html");
}

const listaSalas = document.getElementById("lista-salas");

// Cria um cartão por sala, com o nome e a capacidade.
function mostrarSalas() {
  const lista = document.createElement("ul");
  lista.className = "salas";

  SALAS.forEach((sala) => {
    const item = document.createElement("li");
    item.className = "sala";
    item.dataset.salaId = sala.id;

    const nome = document.createElement("h3");
    nome.textContent = sala.nome;

    const capacidade = document.createElement("p");
    capacidade.textContent = `Capacidade: ${sala.capacidade} pessoas`;

    item.append(nome, capacidade);
    lista.append(item);
  });

  listaSalas.append(lista);
}

mostrarSalas();
