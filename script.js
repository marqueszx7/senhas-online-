let modoClaro = false;
let historico = [];

function gerarSenha() {
  const tamanho = document.getElementById("tamanho").value;
  const usarMaiusculas = document.getElementById("maiusculas").checked;
  const usarMinusculas = document.getElementById("minusculas").checked;
  const usarNumeros = document.getElementById("numeros").checked;
  const usarSimbolos = document.getElementById("simbolos").checked;

  let caracteres = "";
  if (usarMaiusculas) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (usarMinusculas) caracteres += "abcdefghijklmnopqrstuvwxyz";
  if (usarNumeros) caracteres += "0123456789";
  if (usarSimbolos) caracteres += "!@#$%^&*()-_=+[]{}|;:,.<>?/";

  if (!caracteres) {
    alert("Selecione pelo menos uma opção!");
    return;
  }

  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    const indice = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[indice];
  }

  document.getElementById("senha").value = senha;
  adicionarHistorico(senha);
}

function copiarSenha() {
  const campoSenha = document.getElementById("senha");
  if (campoSenha.value === "") {
    alert("Gere uma senha primeiro!");
    return;
  }

  navigator.clipboard.writeText(campoSenha.value);
  const botao = document.getElementById("copiar");
  botao.innerText = "✅";
  setTimeout(() => botao.innerText = "📋", 1500);
}

function adicionarHistorico(senha) {
  historico.unshift(senha);
  if (historico.length > 5) historico.pop(); // mantém no máximo 5

  const lista = document.getElementById("listaHistorico");
  lista.innerHTML = "";

  historico.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item}</span>
      <button onclick="copiarDoHistorico('${item}')">📋</button>
    `;
    lista.appendChild(li);
  });
}

function copiarDoHistorico(senha) {
  navigator.clipboard.writeText(senha);
  alert("Senha copiada do histórico!");
}

function alternarModo() {
  const body = document.body;
  const btn = document.getElementById("modoBtn");

  modoClaro = !modoClaro;
  if (modoClaro) {
    body.classList.add("claro");
    btn.innerText = "🌙";
  } else {
    body.classList.remove("claro");
    btn.innerText = "☀️";
  }
}