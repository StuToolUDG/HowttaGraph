/* splash animado de HowttaGraph · se incluye en el <head> con <script src="splash.js"></script> */
window.__SPLASH__={"id":"howttagraph","nombre":"HowttaGraph","bg":"#16181c","glow":"#4f97c4","word":"#eef0f2","font":"Lora,Georgia,'Times New Roman',serif","weight":600,"tracking":"-1px","tagFont":"'Source Sans 3','Segoe UI',system-ui,sans-serif","wordmark":"Howtta<span style=\"color:#7fb3e0\">Graph</span>","tagline":"aprende cómo piensan los algoritmos de rutas","credito":"equipo LEARN&amp;TUDY","mark":"<svg class=\"sp-mark\" viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n      <g class=\"fade\" style=\"--d:150ms\" stroke=\"#3b4250\" stroke-width=\"3\" stroke-linecap=\"round\">\n        <path d=\"M16 90L34 40M16 90L62 70M34 40L62 70M34 40L76 24M62 70L76 24M62 70L88 104M76 24L104 62M104 62L88 104M16 90L88 104\"/></g>\n      <polyline class=\"draw\" style=\"--d:700ms;--l:150\" points=\"16,90 62,70 76,24 104,62\" fill=\"none\" stroke=\"#e0708f\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle class=\"pop\" style=\"--d:0ms\" cx=\"16\" cy=\"90\" r=\"9\" fill=\"#6faa5e\"/>\n      <circle class=\"pop\" style=\"--d:80ms\" cx=\"34\" cy=\"40\" r=\"8\" fill=\"#16181c\" stroke=\"#5a6170\" stroke-width=\"3\"/>\n      <circle class=\"pop\" style=\"--d:160ms\" cx=\"62\" cy=\"70\" r=\"8\" fill=\"#d99a45\"/>\n      <circle class=\"pop\" style=\"--d:240ms\" cx=\"76\" cy=\"24\" r=\"8\" fill=\"#4f97c4\"/>\n      <circle class=\"pop\" style=\"--d:320ms\" cx=\"88\" cy=\"104\" r=\"8\" fill=\"#16181c\" stroke=\"#5a6170\" stroke-width=\"3\"/>\n      <circle class=\"pop\" style=\"--d:400ms\" cx=\"104\" cy=\"62\" r=\"9\" fill=\"#9178c2\"/>\n      <circle class=\"pop\" style=\"--d:1350ms\" cx=\"104\" cy=\"62\" r=\"15\" fill=\"none\" stroke=\"#9178c2\" stroke-width=\"2.5\" opacity=\".7\"/></svg>"};
// motor del splash (pantalla de logo animado al abrir la página).
// build.mjs le pega la config de cada marca arriba y genera dist/<marca>/splash.js
//
// - se muestra una vez por sesión (sessionStorage); con ?splash en la url se fuerza
// - clic, tecla o 2.6 s después se va solito
// - si el usuario tiene "reducir movimiento", se muestra estático y más corto

(function () {
  var C = window.__SPLASH__;
  if (!C) return;
  var KEY = "splash-visto-" + C.id;
  var forzar = /[?&]splash\b/.test(location.search);
  try { if (!forzar && sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, "1"); } catch (e) {}

  var reducido = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DUR = reducido ? 1200 : 2600;

  // tapa la página desde el <head> para que no se vea un parpadeo antes del logo
  var css =
    "html.sp-on{background:" + C.bg + "!important;overflow:hidden}" +
    "html.sp-on body{background:" + C.bg + "!important}" +
    "html.sp-on body>*:not(#sp-splash){visibility:hidden}" +
    "#sp-splash{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;cursor:pointer;" +
      "background:radial-gradient(60% 55% at 50% 42%," + C.glow + "22 0%,transparent 70%)," + C.bg + ";" +
      "transition:opacity .5s ease,transform .5s ease;font-family:" + C.font + "}" +
    "#sp-splash.sp-sale{opacity:0;transform:scale(1.035)}" +
    "#sp-splash .sp-caja{display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px;text-align:center}" +
    "#sp-splash .sp-mark{width:min(150px,34vw);height:auto;overflow:visible}" +
    "#sp-splash .sp-word{margin:6px 0 0;font-size:clamp(38px,9vw,64px);line-height:1;letter-spacing:" + (C.tracking || "-1px") + ";" +
      "font-weight:" + (C.weight || 700) + ";color:" + C.word + ";text-shadow:0 0 22px " + C.glow + "88,0 0 2px " + C.glow + "55;" +
      "animation:sp-word .8s cubic-bezier(.2,.8,.2,1) .55s both" + (reducido ? "" : ",sp-brillo 2.2s ease-in-out 1.3s infinite") + "}" +
    "#sp-splash .sp-tag{margin:0;font-size:clamp(14px,3.4vw,17px);color:#aab0bf;letter-spacing:.2px;font-family:" + (C.tagFont || C.font) + ";" +
      "animation:sp-fade .7s ease 1s both}" +
    "#sp-splash .sp-cred{margin:2px 0 0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#7c8396;animation:sp-fade .7s ease 1.2s both}" +
    // piezas del logo: cada una con su retraso en --d
    "#sp-splash .sp-mark *{transform-box:fill-box}" +
    "#sp-splash .pop{transform-origin:center;animation:sp-pop .55s cubic-bezier(.3,1.5,.5,1) var(--d,0ms) both}" +
    "#sp-splash .grow{transform-origin:50% 100%;animation:sp-grow .55s cubic-bezier(.2,.9,.3,1.2) var(--d,0ms) both}" +
    "#sp-splash .growx{transform-origin:0 50%;animation:sp-growx .6s cubic-bezier(.2,.8,.2,1) var(--d,0ms) both}" +
    "#sp-splash .drop{transform-origin:center;animation:sp-drop .5s cubic-bezier(.2,.9,.3,1.25) var(--d,0ms) both}" +
    "#sp-splash .fade{animation:sp-fade .5s ease var(--d,0ms) both}" +
    "#sp-splash .draw{stroke-dasharray:var(--l,300);stroke-dashoffset:var(--l,300);animation:sp-draw .8s ease var(--d,0ms) forwards}" +
    "#sp-splash .wipe{animation:sp-wipe .7s cubic-bezier(.6,0,.2,1) var(--d,0ms) both}" +
    "@keyframes sp-pop{from{opacity:0;transform:scale(.2) rotate(-12deg)}}" +
    "@keyframes sp-grow{from{transform:scaleY(0)}}" +
    "@keyframes sp-growx{from{transform:scaleX(0)}}" +
    "@keyframes sp-drop{from{opacity:0;transform:translateY(-40%) scale(.9)}}" +
    "@keyframes sp-fade{from{opacity:0;transform:translateY(6px)}}" +
    "@keyframes sp-draw{to{stroke-dashoffset:0}}" +
    "@keyframes sp-wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}" +
    "@keyframes sp-word{from{opacity:0;transform:translateY(14px);filter:blur(8px)}}" +
    "@keyframes sp-brillo{50%{text-shadow:0 0 34px " + C.glow + "cc,0 0 4px " + C.glow + "88}}" +
    (reducido ? "#sp-splash *{animation:none!important;stroke-dashoffset:0!important}" : "");

  // fuente de la marca (si la página no la trae)
  if (C.fontUrl) {
    var lk = document.createElement("link");
    lk.rel = "stylesheet"; lk.href = C.fontUrl;
    (document.head || document.documentElement).appendChild(lk);
  }

  var st = document.createElement("style");
  st.id = "sp-estilos";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  document.documentElement.classList.add("sp-on");

  function montar() {
    var el = document.createElement("div");
    el.id = "sp-splash";
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", C.nombre);
    el.innerHTML =
      '<div class="sp-caja">' + C.mark +
      '<p class="sp-word">' + C.wordmark + "</p>" +
      '<p class="sp-tag">' + C.tagline + "</p>" +
      (C.credito ? '<p class="sp-cred">' + C.credito + "</p>" : "") +
      "</div>";
    document.body.appendChild(el);

    var cerrado = false;
    function cerrar() {
      if (cerrado) return;
      cerrado = true;
      el.classList.add("sp-sale");
      document.documentElement.classList.remove("sp-on");
      setTimeout(function () { el.remove(); st.remove(); }, 520);
      removeEventListener("keydown", cerrar);
    }
    el.addEventListener("click", cerrar);
    addEventListener("keydown", cerrar);
    setTimeout(cerrar, DUR);
  }
  if (document.body) montar();
  else document.addEventListener("DOMContentLoaded", montar);
})();
