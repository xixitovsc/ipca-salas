// Dados e funções partilhados por todas as páginas.
// Combinar com o grupo antes de alterar este ficheiro.

// Utilizadores e palavras-passe fictícios, só para teste.
const UTILIZADORES = [
  { id: "ana", nome: "Ana Teste", senha: "teste123" },
  { id: "rui", nome: "Rui Teste", senha: "teste123" }
];

// Salas de exemplo.
const SALAS = [
  { id: 1, nome: "Sala A1", capacidade: 20 },
  { id: 2, nome: "Sala A2", capacidade: 30 },
  { id: 3, nome: "Sala B1", capacidade: 12 },
  { id: 4, nome: "Laboratório 1", capacidade: 24 }
];

const CHAVE_RESERVAS = "ipca-salas-reservas";

// Formato de cada reserva:
// { id, salaId, utilizadorId, data: "2027-01-15", inicio: "10:00", fim: "12:00" }

function lerReservas() {
  const texto = localStorage.getItem(CHAVE_RESERVAS);
  return texto ? JSON.parse(texto) : [];
}

function guardarReservas(reservas) {
  localStorage.setItem(CHAVE_RESERVAS, JSON.stringify(reservas));
}
