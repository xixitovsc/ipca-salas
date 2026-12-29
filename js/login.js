// US01: login simulado (Francisco)

const formLogin = document.getElementById("form-login");
const erroLogin = document.getElementById("erro-login");

formLogin.addEventListener("submit", (evento) => {
  // Impede o browser de recarregar a página ao enviar o formulário.
  evento.preventDefault();

  const id = document.getElementById("utilizador").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value;

  if (id === "" || senha === "") {
    erroLogin.textContent = "Preenche o utilizador e a palavra-passe.";
    return;
  }

  const utilizador = UTILIZADORES.find((u) => u.id === id && u.senha === senha);

  if (!utilizador) {
    erroLogin.textContent = "Utilizador ou palavra-passe incorretos.";
    return;
  }

  iniciarSessao(utilizador);
  window.location.href = "salas.html";
});
