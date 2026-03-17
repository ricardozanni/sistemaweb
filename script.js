// Função para mudar a cor de fundo
function mudarCor() {
  const cores = ["#f0f8ff", "#ffe4e1", "#e6ffe6", "#ffffcc", "#e6e6fa"];
  const corAtual = document.body.style.backgroundColor;
  let novaCor = cores[Math.floor(Math.random() * cores.length)];

  // Evita repetir a cor atual
  while (novaCor === corAtual) {
    novaCor = cores[Math.floor(Math.random() * cores.length)];
  }

  document.body.style.backgroundColor = novaCor;
}

// Função para mostrar mensagem
function mostrarMensagem() {
  alert("Obrigado por visitar minha página! 😊");
}
