// Sessão do utilizador, usada por todas as páginas.

const CHAVE_SESSAO = "ipca-salas-sessao";

// Guarda só o id, nunca a palavra-passe.
function iniciarSessao(utilizador) {
  localStorage.setItem(CHAVE_SESSAO, utilizador.id);
}

// Devolve o utilizador com sessão iniciada, ou undefined se não houver.
function utilizadorAtual() {
  const id = localStorage.getItem(CHAVE_SESSAO);
  return UTILIZADORES.find((u) => u.id === id);
}

function terminarSessao() {
  localStorage.removeItem(CHAVE_SESSAO);
  window.location.href = "index.html";
}

// Mostra o nome e o botão Sair nas páginas que têm essa área.
const areaUtilizador = document.getElementById("area-utilizador");

if (areaUtilizador && utilizadorAtual()) {
  document.getElementById("nome-utilizador").textContent = utilizadorAtual().nome;
  document.getElementById("botao-sair").addEventListener("click", terminarSessao);
  areaUtilizador.hidden = false;
}
