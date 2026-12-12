// Copia a soma SHA-256
(() => {
  "use strict";

  const hash = document.getElementById("hash");
  const status = document.getElementById("copiado");

  document.getElementById("copiar").onclick = async () => {
    try {
      await navigator.clipboard.writeText(hash.textContent.trim());
      status.textContent = "Copiado.";
    } catch {
      getSelection().selectAllChildren(hash);
      status.textContent = "Selecionado. Copie com Ctrl + C.";
    }
  };
})();
