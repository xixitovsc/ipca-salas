const campoSala = document.getElementById("sala");

// Cria uma opção na lista por cada sala do dados.js.
SALAS.forEach((sala) => {
  const opcao = document.createElement("option");
  opcao.value = sala.id;
  opcao.textContent = `${sala.nome} (${sala.capacidade} lugares)`;
  campoSala.appendChild(opcao);
});

const formReserva = document.getElementById("form-reserva");
const mensagemReserva = document.getElementById("mensagem-reserva");

formReserva.addEventListener("submit", (evento) => {
  // Impede o browser de recarregar a página.
  evento.preventDefault();

  const data = document.getElementById("data").value;
  const inicio = document.getElementById("inicio").value;
  const fim = document.getElementById("fim").value;

  if (data === "" || inicio === "" || fim === "") {
    mensagemReserva.className = "erro";
    mensagemReserva.textContent = "Preenche a data, a hora de início e a hora de fim.";
    return;
  }

  const reservas = lerReservas();

  reservas.push({
    id: Date.now(),
    salaId: Number(campoSala.value),
    utilizadorId: utilizadorAtual().id,
    data: data,
    inicio: inicio,
    fim: fim
  });

  guardarReservas(reservas);

  const sala = campoSala.options[campoSala.selectedIndex].text;
  mensagemReserva.className = "sucesso";
  mensagemReserva.textContent = `Reserva feita: ${sala}, ${data}, das ${inicio} às ${fim}.`;
  formReserva.reset();
});