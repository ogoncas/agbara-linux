// Lista de correções por build.
// Para registrar uma correção, adicione um item em "correcoes" do build correspondente.
// Para um build novo, adicione um objeto no INÍCIO da lista (o mais recente primeiro).
(() => {
  "use strict";

  const BUILDS = [
    { versao: "2026.12.20-2", data: "20/12/2026", correcoes: [
    ] },
    { versao: "2026.12.20", data: "20/12/2026", correcoes: [
    ] },
    { versao: "2026.12.19-2", data: "19/12/2026", correcoes: [
      { titulo: "Celulares Android e pastas de rede não abriam no gerenciador de arquivos", detalhe: "Inclui gvfs-backends, gvfs-fuse, mtp-tools, go-mtpfs e libmtp-runtime, permitindo acessar celulares por MTP e pastas de rede pelo Thunar." },
      { titulo: "Pendrives e HDs exFAT e NTFS sem suporte completo", detalhe: "Inclui exfatprogs e ntfs-3g para formatar, reparar e gravar em discos exFAT e NTFS. A desativação do scan NTFS do instalador agora vale só na sessão live, e o sistema instalado mantém o ntfsinfo normal." },
      { titulo: "Teclado e fonte do console (TTY) fora do padrão", detalhe: "Inclui o console-setup para aplicar o layout de teclado e a fonte do sistema também nos terminais de texto." },
    ] },
    { versao: "2026.12.19", data: "19/12/2026", correcoes: [
      { titulo: "Wi-Fi não funcionava na sessão live", detalhe: "Inclui wpasupplicant e wireless-regdb na ISO, que antes ficavam de fora porque o NetworkManager só os recomenda e a build não instala recomendações." },
      { titulo: "Instalação não iniciava com Secure Boot ligado", detalhe: "Adiciona shim-signed e grub-efi-amd64-signed ao sistema instalado, permitindo instalar e iniciar com Secure Boot ativado." },
      { titulo: "Wallpaper sumia depois de instalar os drivers NVIDIA", detalhe: "O driver proprietário renomeia as saídas de vídeo (DP-0, HDMI-0, DVI-D-0). Os nomes foram adicionados à configuração padrão, e o script de reparo agora aguarda o xfdesktop e o xrandr ficarem prontos." },
      { titulo: "Calamares podia continuar instalado após o primeiro boot", detalhe: "A limpeza do primeiro boot agora espera o apt liberar o bloqueio e só se desativa quando conclui com sucesso. Se falhar, tenta de novo no boot seguinte." },
      { titulo: "Alt+Tab não funcionava", detalhe: "Restaura o Alt+Tab nativo do xfwm4. Apenas o Super+Tab foi movido para o Rofi, para listar janelas." },
      { titulo: "Dual boot não aparecia no menu do GRUB", detalhe: "Ativa o os-prober, que vem desativado por padrão no GRUB atual, para detectar outros sistemas instalados." },
      { titulo: "Lista de usuários sumia da tela de login após atualizações", detalhe: "A opção foi movida para a configuração do Agbara, em vez de editar um arquivo do pacote do LightDM, que as atualizações sobrescreviam." },
      { titulo: "Logo do Debian voltava após atualizações", detalhe: "As logos do Agbara são reaplicadas automaticamente quando uma atualização trouxer os ícones do Debian de volta." },
      { titulo: "Pacotes essenciais ausentes", detalhe: "Inclui microcode AMD e Intel, fontes Liberation e emoji colorido (sites e Chromium), nano, less e x11-xserver-utils." },
    ] },
    { versao: "2026.12.15-2", data: "15/12/2026", correcoes: [
      { titulo: "LightDM demora no 1º boot", detalhe: "Move dpkg/autoremove do agbara-postinstall para serviço em 2ª fase com atraso e baixa prioridade, liberando o LightDM." },
      { titulo: "Atalhos Tab conflitam no XFCE", detalhe: "Ativa override nos atalhos do xfwm4 e remove Alt+Tab, Alt+Shift+Tab e Super+Tab para não conflitar com o Rofi." },
    ] },
    { versao: "2026.12.15", data: "15/12/2026", correcoes: [
      { titulo: "Calamares trava com SSD externo FAT32 na sessão live", detalhe: "Corrigido falso travamento do Calamares com SSD externo FAT32 conectado na sessão live ao interceptar chamadas fsck.fat -n -v sem timeout do kpmcore." },
    ] },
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
