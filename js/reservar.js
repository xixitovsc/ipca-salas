const campoSala = document.getElementById("sala");

// Cria uma opção na lista por cada sala do dados.js.
SALAS.forEach((sala) => {
  const opcao = document.createElement("option");
  opcao.value = sala.id;
  opcao.textContent = `${sala.nome} (${sala.capacidade} lugares)`;
  campoSala.appendChild(opcao);
});