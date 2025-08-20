let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const slideDuration = 8000; // Tempo de cada slide em milissegundos (exemplo: 5000 = 5 segundos)

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % totalSlides;
  slides[currentSlide].classList.add('active');
}

setInterval(showNextSlide, slideDuration);

function abrirModal(id) {
  document.getElementById(id).style.display = 'block';
}

function fecharModal(id) {
  document.getElementById(id).style.display = 'none';
}

window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
};

function irPara(pagina) {
  window.location.href = pagina;
}

function verificarLogin(event) {
    event.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === "adm" && senha === "123") {
        window.location.href = "admin.html"; // Redireciona para página do administrador
    } else if (usuario === "funcionario" && senha === "123") {
        window.location.href = "funcionario.html"; // Redireciona para página do funcionário
    } else {
        alert("Usuário ou senha incorretos.");
    }

    return false;
}

function abrirSelecaoPerfil() {
    const usuario = document.getElementById('usuarioInput').value;
    const senha = document.getElementById('senhaInput').value;

    if (usuario && senha) {
        // Mostra o modal para escolher o perfil
        document.getElementById('selecaoPerfil').style.display = 'block';
    } else {
        alert("Por favor, preencha usuário e senha.");
    }
}

function verificarLogin(perfil) {
    const usuario = document.getElementById('usuarioInput').value;
    const senha = document.getElementById('senhaInput').value;

    if (perfil === "admin" && usuario === "adm" && senha === "123") {
        window.location.href = "admin.html";
    } else if (perfil === "funcionario" && usuario === "funcionario" && senha === "123") {
        window.location.href = "funcionario.html";
    } else {
        alert("Usuário ou senha inválidos para o perfil selecionado.");
    }
}

function fecharModal(id) {
    document.getElementById(id).style.display = 'none';
}

let perfilSelecionado = "";

function abrirSelecaoPerfil() {
    document.getElementById("selecaoPerfil").style.display = "block";
}

function mostrarLogin(perfil) {
    perfilSelecionado = perfil;
    document.getElementById("selecaoPerfil").style.display = "none";
    document.getElementById("loginModal").style.display = "block";
}

function verificarLogin() {
    const usuario = document.getElementById("usuarioInput").value;
    const senha = document.getElementById("senhaInput").value;

    if (perfilSelecionado === "gestor" && usuario === "adm" && senha === "123") {
        window.location.href = "pag_gestor_.html";
    } else if (perfilSelecionado === "funcionario" && usuario === "funcionario" && senha === "123") {
        window.location.href = "pagfuncionario.html";
    } else {
        alert("Usuário ou senha incorretos.");
    }
}

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}
