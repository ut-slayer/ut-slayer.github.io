/* AurealNix — small and optional. The pages read fine without it: this only
   adds the light/dark button and the screenshot carousel controls. */

(function () {
  "use strict";

  var raiz = document.documentElement;
  var CLAVE = "aurealnix-tema";
  raiz.classList.add("con-js");

  function guardado() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(t) { try { localStorage.setItem(CLAVE, t); } catch (e) {} }

  function aplicar(tema, boton) {
    raiz.setAttribute("data-tema", tema);
    if (!boton) return;
    var oscuro = tema === "oscuro";
    boton.setAttribute("aria-pressed", oscuro ? "true" : "false");
    boton.textContent = oscuro ? "Light mode" : "Dark mode";
  }

  function tema() {
    var boton = document.getElementById("tema");
    aplicar(guardado() || "claro", boton);
    if (boton) boton.addEventListener("click", function () {
      var nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
      aplicar(nuevo, boton);
      guardar(nuevo);
    });
  }

  function carrusel() {
    var pista = document.getElementById("pista");
    if (!pista) return;
    var diapos = Array.prototype.slice.call(pista.children);
    var puntos = document.getElementById("puntos");
    puntos.innerHTML = diapos.map(function (d, i) {
      return '<button type="button" aria-label="Show screenshot ' + (i + 1) + '"></button>';
    }).join("");
    var bp = Array.prototype.slice.call(puntos.children);
    var actual = 0;
    function ir(i) {
      actual = (i + diapos.length) % diapos.length;
      pista.scrollTo({ left: diapos[actual].offsetLeft - pista.offsetLeft });
    }
    function marcar() {
      actual = Math.round(pista.scrollLeft / Math.max(1, pista.clientWidth));
      bp.forEach(function (b, i) { b.setAttribute("aria-current", i === actual ? "true" : "false"); });
    }
    document.getElementById("anterior").addEventListener("click", function () { ir(actual - 1); });
    document.getElementById("siguiente").addEventListener("click", function () { ir(actual + 1); });
    bp.forEach(function (b, i) { b.addEventListener("click", function () { ir(i); }); });
    pista.addEventListener("scroll", function () { requestAnimationFrame(marcar); }, { passive: true });
    pista.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(actual + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual - 1); }
    });
    marcar();
  }

  function iniciar() { tema(); carrusel(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
