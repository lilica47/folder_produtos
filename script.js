function rolarParaProdutos() {
  const secaoProdutos = document.getElementById("produtos");
  secaoProdutos.scrollIntoView({ behavior: "smooth" });
}

function mostrarContato() {
  const contato = document.getElementById("infoContato");
  contato.innerHTML = "E-mail: comercial@rosenberger.com | Telefone: +55 (12) XXXX-XXXX";
}
