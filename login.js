function mostrarRegistro() {
  document.getElementById('loginForm').classList.add('hidden');
  document.getElementById('registroForm').classList.remove('hidden');
  document.getElementById('titulo').textContent = 'Crear Cuenta';
}

function mostrarLogin() {
  document.getElementById('registroForm').classList.add('hidden');
  document.getElementById('loginForm').classList.remove('hidden');
  document.getElementById('titulo').textContent = 'Iniciar Sesión';
}

function mostrarModal(titulo, mensaje, callback) {
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.top = "0";
  modal.style.left = "0";
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(0,0,0,0.6)";
  modal.style.display = "flex";
  modal.style.justifyContent = "center";
  modal.style.alignItems = "center";
  modal.style.zIndex = "9999";

  const caja = document.createElement("div");
  caja.style.background = "white";
  caja.style.color = "#333";
  caja.style.padding = "35px 50px";
  caja.style.borderRadius = "20px";
  caja.style.textAlign = "center";
  caja.style.fontFamily = "Montserrat";
  caja.style.minWidth = "300px";
  caja.innerHTML = `<h3>${titulo}</h3><p>${mensaje}</p><br><button id="okBtn">Continuar</button>`;

  const okBtn = caja.querySelector("#okBtn");
  okBtn.style.padding = "10px 20px";
  okBtn.style.border = "none";
  okBtn.style.borderRadius = "15px";
  okBtn.style.cursor = "pointer";
  okBtn.style.fontWeight = "600";
  okBtn.style.background = "linear-gradient(90deg, #00c78b, #3a8ef6)";
  okBtn.style.color = "#fff";

  okBtn.onclick = () => {
    document.body.removeChild(modal);
    callback();
  };

  modal.appendChild(caja);
  document.body.appendChild(modal);
}

function iniciarSesion() {
  const usuario = document.getElementById('usuarioLogin').value;
  const contrasena = document.getElementById('contrasenaLogin').value;
  if (usuario && contrasena) {
    mostrarModal("✅ Sesión iniciada", "Bienvenido de nuevo, " + usuario + "!", () => {
      window.location.href = "index.html";
    });
  } else {
    alert("Por favor completa todos los campos ❌");
  }
}

function registrar() {
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const usuario = document.getElementById('usuarioRegistro').value;
  const contrasena = document.getElementById('contrasenaRegistro').value;
  if (nombre && correo && usuario && contrasena) {
    mostrarModal("🎉 Registro Exitoso", "Tu cuenta ha sido creada correctamente.", () => {
      window.location.href = "index.html";
    });
  } else {
    alert("Por favor completa todos los campos ❌");
  }
}