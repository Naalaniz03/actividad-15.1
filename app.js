var textos = [
  "…vestibulum mollis, tortor ac congue commodo",
  "…quis vulputate dolor augue ut mauris",
  "…nascetur ridiculus mus" 
];
var rot = document.getElementById("rotador");
var idx = 0;

function cambiar() {
  rot.textContent = textos[idx];
  idx = (idx + 1) % textos.length;
}
cambiar();
setInterval(cambiar, 2000);

// panel de opciones (solo lg)
var linkOpciones = document.getElementById("linkOpciones");
var panelOpciones = document.getElementById("panelOpciones");

if (linkOpciones) {
  linkOpciones.addEventListener("click", function (e) {
    e.preventDefault();

    if (panelOpciones.classList.contains("d-none")) {
      panelOpciones.classList.remove("d-none");

        // cerrar offcanvas si está abierto
      var oc = document.getElementById("ocMenu");
      var inst = bootstrap.Offcanvas.getInstance(oc);
      if (inst) {
        inst.hide();
      }
    } else {
      panelOpciones.classList.add("d-none");
    }
  });
}

