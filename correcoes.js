// Lista de correções por build.
// Para registrar uma correção, adicione um item em "correcoes" do build correspondente.
// Para um build novo, adicione um objeto no INÍCIO da lista (o mais recente primeiro).
(() => {
  "use strict";

  const BUILDS = [
    { versao: "2026.12.15-2", data: "15/12/2026", correcoes: [
      { titulo: "LightDM demora no 1º boot", detalhe: "Move dpkg/autoremove do agbara-postinstall para serviço em 2ª fase com atraso e baixa prioridade, liberando o LightDM." },
      { titulo: "Atalhos Tab conflitam no XFCE", detalhe: "Ativa override nos atalhos do xfwm4 e remove Alt+Tab, Alt+Shift+Tab e Super+Tab para não conflitar com o Rofi." },
    ] },
    { versao: "2026.12.15", data: "15/12/2026", correcoes: [
      { titulo: "Calamares trava com SSD externo FAT32 na sessão live", detalhe: "Corrigido falso travamento do Calamares com SSD externo FAT32 conectado na sessão live ao interceptar chamadas fsck.fat -n -v sem timeout do kpmcore." },
    ] },
    { versao: "2026.12.13", data: "13/12/2026", correcoes: [] },
    { versao: "2026.12.12-3", data: "12/12/2026", correcoes: [] },
  ];

  const log = document.getElementById("log");
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  BUILDS.forEach((b, i) => {
    const d = el("details", "build");
    d.open = i === 0;
    const sum = el("summary");
    sum.append(el("b", "", "Build " + b.versao), el("span", "date", b.data));
    const n = b.correcoes.length;
    sum.append(el("span", "count" + (n ? " has" : ""), n ? n + (n === 1 ? " correção" : " correções") : "sem correções"));
    d.append(sum);

    if (n) {
      const ul = el("ul");
      b.correcoes.forEach((c) => {
        const li = el("li");
        li.append(el("strong", "", c.titulo));
        if (c.detalhe) li.append(el("span", "", c.detalhe));
        ul.append(li);
      });
      d.append(ul);
    } else {
      d.append(el("p", "none", "Nenhuma correção registrada neste build."));
    }
    log.append(d);
  });
})();
