// Demonstração do lançador de aplicativos
(() => {
  "use strict";

  const apps = [
    ["Chromium", "#eef4fc"],
    ["Terminal", "#5fc0d3"],
    ["Arquivos", "#39ac86"],
    ["Editor de texto", "#cc8a57"],
  ];
  const q = document.getElementById("q"),
    list = document.getElementById("list"),
    msg = document.getElementById("msg"),
    box = document.getElementById("launch"),
    tog = document.getElementById("tog");
  let sel = 0,
    found = apps;
  const norm = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  function open(a) {
    msg.textContent = "No sistema instalado, isto abriria: " + a[0] + ".";
  }
  function draw() {
    found = apps.filter((a) => norm(a[0]).includes(norm(q.value)));
    sel = Math.max(0, Math.min(sel, found.length - 1));
    list.textContent = "";
    found.forEach((a, i) => {
      const li = document.createElement("li"),
        d = document.createElement("i");
      d.style.background = a[1];
      li.append(d, a[0]);
      if (i === sel) li.className = "on";
      li.onclick = () => {
        sel = i;
        draw();
        open(a);
      };
      list.append(li);
    });
    if (!found.length) list.textContent = "Nada encontrado.";
  }
  q.oninput = () => {
    sel = 0;
    draw();
  };
  q.onkeydown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      sel += e.key === "ArrowDown" ? 1 : -1;
      draw();
    } else if (e.key === "Enter" && found[sel]) open(found[sel]);
    else if (e.key === "Escape") {
      box.hidden = true;
      tog.setAttribute("aria-expanded", "false");
      tog.focus();
    }
  };
  tog.onclick = () => {
    box.hidden = !box.hidden;
    tog.setAttribute("aria-expanded", String(!box.hidden));
    if (!box.hidden) q.focus();
  };
  draw();
})();
