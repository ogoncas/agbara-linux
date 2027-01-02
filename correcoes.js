// Lista de correções por build.
// Para registrar uma correção, adicione um item em "correcoes" do build correspondente.
// Para um build novo, adicione um objeto no INÍCIO da lista (o mais recente primeiro).
(() => {
  "use strict";

  const BUILDS = [
    { versao: "2027.01.02", data: "02/01/2027", correcoes: [
      { titulo: "Bluetooth", detalhe: "Incluídos o BlueZ e o gerenciador Blueman, com o serviço ativado e suporte a áudio Bluetooth." },
      { titulo: "Impressão com CUPS", detalhe: "Incluídos o CUPS, drivers de impressora, o configurador de impressoras e a descoberta de impressoras na rede." },
      { titulo: "Codecs de mídia", detalhe: "Incluídos FFmpeg, plugins GStreamer, aceleração de vídeo VA-API e suporte a imagens HEIF, AVIF e WebP." },
      { titulo: "Bloqueio de outros desktops também no sistema instalado", detalhe: "A regra do APT passa a permanecer no sistema depois da instalação." },
      { titulo: "ISO com número do build e SHA-256", detalhe: "O build.sh gera a ISO com o número do build no nome e um arquivo .sha256 para conferência." },
      { titulo: "Limpeza dos arquivos do modo live", detalhe: "Os serviços e scripts usados apenas no modo live são removidos no primeiro boot do sistema instalado." },
      { titulo: "Falhas na ativação de serviços interrompem o build", detalhe: "Os hooks deixam de ignorar erros ao ativar serviços." },
      { titulo: "Players de música e vídeo", detalhe: "Incluídos o Quod Libet para músicas e o Parole para vídeos, definidos como programas padrão." },
      { titulo: "Calculadora", detalhe: "Incluído o Galculator." },
    ] },
    { versao: "2027.01.01-2", data: "01/01/2027", correcoes: [
      { titulo: "Pendrive de instalação protegido no modo 'carregar na RAM'", detalhe: "O instalador passa a reconhecer a mídia de instalação também pelo rótulo AGBARA (ISO9660 ou FAT), impedindo que o pendrive seja escolhido como disco de destino." },
      { titulo: "Senha do usuário com pelo menos 8 caracteres", detalhe: "A tela de usuário informa o tamanho mínimo e recusa senhas menores." },
      { titulo: "Número do build no sistema", detalhe: "O /etc/os-release passa a informar o build em BUILD_ID, lido de /usr/share/agbara/build-id." },
      { titulo: "Chave do Flathub conferida no build", detalhe: "O hook 0300 só adiciona o Flathub se o endereço e a impressão digital da chave forem os esperados; caso contrário, o build falha." },
      { titulo: "Visualizador de imagens do instalador checado no build", detalhe: "O artview.py entrou na verificação de compilação do hook 0900." },
    ] },
    { versao: "2027.01.01", data: "01/01/2027", correcoes: [
      { titulo: "Nova tela de inicialização (Plymouth)", detalhe: "O sistema ganhou uma tela gráfica de inicialização e desligamento no padrão do Agbara, com logo central e brilho pulsante, ativada na ISO e no sistema instalado." },
      { titulo: "Senha do disco na tela gráfica", detalhe: "O pedido de senha do disco criptografado passa a aparecer dentro do tema." },
      { titulo: "Atalhos genéricos ocultos do menu", detalhe: "Visualizador de imagens, Reprodutor de áudio e Reprodutor de vídeo do Xfce não aparecem mais no menu." },
    ] },
    { versao: "2026.12.31", data: "31/12/2026", correcoes: [
      { titulo: "Instalador em tela cheia e sem bordas", detalhe: "O instalador abre ocupando a tela inteira, sem bordas nem barra de título. O conteúdo fica em uma coluna central, sem esticar os formulários em monitores largos, e o botão 'Cancelar' continua disponível para sair." },
      { titulo: "Área de imagens adaptável", detalhe: "As imagens das telas de boas-vindas e de instalação se ajustam ao espaço livre sem distorcer, com moldura fina. Os slides ganharam transição suave e indicadores de posição (novo componente artview.py)." },
      { titulo: "Artes do instalador redesenhadas", detalhe: "Tela de boas-vindas e os quatro slides refeitos no padrão Arc-Dark, com cantos retos e formato 16:9, gerados em 1920×1080. O slide de atalhos agora descreve a função de cada um." },
      { titulo: "Novas fotos de perfil", detalhe: "As oito opções de avatar foram redesenhadas." },
      { titulo: "Novas artes de boot", detalhe: "O fundo do GRUB e a tela de splash foram refeitos no mesmo estilo do instalador." },
      { titulo: "Temporizador dos slides duplicado após falha", detalhe: "Ao tentar instalar novamente depois de uma falha, o instalador não cria mais um segundo temporizador para os slides." },
      { titulo: "Pacote python3-gi-cairo adicionado", detalhe: "Incluído na lista de pacotes, pois é necessário para desenhar a nova área de imagens." },
    ] },
    { versao: "2026.12.30", data: "30/12/2026", correcoes: [
    ] },
    { versao: "2026.12.26", data: "26/12/2026", correcoes: [
    ] },
    { versao: "2026.12.25", data: "25/12/2026", correcoes: [
      { titulo: "Tela de boas-vindas do instalador simplificada", detalhe: "Removidos os tópicos sobre btrfs com subvolumes, criptografia opcional e arquivo de swap." },
      { titulo: "Criptografia do disco obrigatória", detalhe: "Toda instalação usa LUKS2, sem opção de desativar. A tela de disco avisa que a senha será pedida sempre que o computador ligar e que, se for esquecida, os dados não poderão ser recuperados. O aviso sobre instalar sem criptografia foi removido." },
      { titulo: "Swap com modo automático ou manual", detalhe: "No modo automático, o arquivo de swap tem de 2 a 8 GiB conforme a memória. No manual, o tamanho vai de 0 a 64 GiB (0 = sem swap)." },
      { titulo: "Login automático removido do instalador", detalhe: "A opção 'Entrar automaticamente' saiu da tela de criação do usuário e do processo de instalação." },
      { titulo: "Foto de perfil na criação do usuário", detalhe: "A foto aparece centralizada, com um ícone de lápis que abre uma janela com oito opções nas cores do Arc-Dark, além das iniciais do nome de usuário, usadas quando nenhuma foto é escolhida. A imagem é gravada no AccountsService (tela de login) e em ~/.face." },
    ] },
    { versao: "2026.12.24", data: "24/12/2026", correcoes: [
    ] },
    { versao: "2026.12.22-2", data: "22/12/2026", correcoes: [
      { titulo: "Nomes de grupos do sistema recusados na criação de usuário", detalhe: "A validação de nome de usuário (validate_username) agora consulta os grupos do sistema (grp.getgrnam, GID < 1000 e nogroup) e rejeita nomes como users, sudo, audio, staff, video e operator já na tela de usuário, evitando falha do useradd após alterar o disco." },
      { titulo: "Tamanho do swap somado ao espaço mínimo exigido", detalhe: "O cálculo de espaço necessário passa a incluir o tamanho escolhido para o swap (tanto no modo de disco inteiro quanto no espaço livre), impedindo que a instalação falhe depois do particionamento." },
      { titulo: "Tratamento de estado e recuperação após falha no instalador", detalhe: "Em caso de erro, o plano antigo é descartado, o aviso ao fechar passa a informar que o disco pode ter sido alterado, nenhum outro disco é selecionado automaticamente no lugar de um que desapareceu e o instalador retorna à tela de seleção de disco." },
      { titulo: "Cache de espaço livre limpo ao atualizar lista de discos", detalhe: "O botão 'Atualizar lista' agora chama self.geo_cache.clear() em _refresh_disks para refletir alterações feitas externamente (como no GParted) e preserva o disco selecionado." },
      { titulo: "Proteção contra sobrescrita de BOOTX64.EFI em dual boot", detalhe: "O fallback grub-install --removable não é mais executado quando já existe um EFI/BOOT/BOOTX64.EFI em uma partição EFI reaproveitada; nesse caso, a instalação falha com uma explicação clara." },
      { titulo: "Reconferência do disco de destino antes da gravação", detalhe: "Antes de executar wipefs, o processo root agora reconfere tamanho, modelo, número de série e partições do disco informado, além de recusar o pendrive da sessão live." },
      { titulo: "Condição de corrida corrigida na finalização do worker", detalhe: "A thread do worker em _worker não depende mais da flag worker_finished atualizada pela thread da interface, eliminando o risco de erro falso após uma instalação concluída." },
      { titulo: "Chave pública do repositório agbara-apt fixada no projeto", detalhe: "A chave foi adicionada em usr/share/agbara/keys/agbara-apt.asc e o hook 0050 agora valida e exporta apenas a chave com o fingerprint oficial (7F67 DD0B D665 538A 227B C440 2D42 5161 99AE 3329)." },
      { titulo: "Pinning do APT restringindo o repositório agbara-apt", detalhe: "Adicionada regra em /etc/apt/preferences.d/agbara-apt com Pin-Priority: -1 para o repositório ogoncas.github.io e prioridade 500 apenas para os cinco pacotes próprios (xfce-store, gerenciador-usuario, xfce4-modern-menu, qogir-cursor-theme e agbara-snapshots), válida também no sistema instalado." },
      { titulo: "Script do papirus-folders fixado por commit e SHA-256", detalhe: "O hook 0200 passou a baixar o papirus-folders usando o hash completo do commit da v1.14.0 e verifica a integridade do arquivo por SHA-256 antes de executá-lo como root." },
      { titulo: "Documentação de testes em VM atualizada", detalhe: "Acrescentados ao INSTALADOR.md os cenários de teste com Secure Boot ativado e de falha seguida de nova tentativa." },
    ] },
    { versao: "2026.12.22", data: "22/12/2026", correcoes: [
      { titulo: "Novo instalador GTK3 substituindo o Calamares", detalhe: "Substitui o Calamares pelo agbara-installer (em config/includes.chroot/usr/lib/agbara-installer/), com interface GTK3 rodando como usuário da sessão e backend em processo separado via sudo -n --worker (comunicação JSON via stdin/stdout, sem gravar senhas no log). Instala exclusivamente em btrfs (subvolumes @, @home, @log, @cache e @swap opcional, compress=zstd:3, noatime e discard=async em SSD), com suporte a UEFI e BIOS, criptografia LUKS2 opcional, swap em arquivo e modos de disco inteiro ou espaço livre GPT (reaproveitando a ESP para dual boot com os-prober). Log em /tmp/agbara-installer.log (copiado para /var/log/agbara-installer.log)." },
    ] },
    { versao: "2026.12.21-3", data: "21/12/2026", correcoes: [
      { titulo: "Comando fdisk ausente no sistema", detalhe: "Inclui o pacote fdisk, que não vinha na ISO nem no sistema instalado, para listar e editar tabelas de partição no terminal." },
    ] },
    { versao: "2026.12.21-2", data: "21/12/2026", correcoes: [
    ] },
    { versao: "2026.12.21", data: "21/12/2026", correcoes: [
      { titulo: "Cursor Qogir no sistema e na tela de login", detalhe: "Adiciona o qogir-cursor-theme (repositório agbara-apt) e aplica o 'Qogir Cursors' em tamanho 22 na sessão XFCE/GTK, no X11 e no LightDM. O novo hook 0210-agbara-cursor descobre o diretório do tema pelo nome no index.theme e preenche as configurações; se o tema não for encontrado, o build falha com mensagem clara." },
      { titulo: "Apps fixados no Docklike e nos favoritos do menu", detalhe: "Chromium, Thunar, Loja do XFCE, Mousepad e Terminal vêm fixados no Docklike (pinned) e nos favoritos do Menu Moderno. Na sessão live, o instalador continua aparecendo no início dos favoritos." },
      { titulo: "Usuário da sessão live aparecia como Debian Live user", detalhe: "O nome de exibição agora é 'Agbara Live user', definido em /etc/live/config.conf.d/agbara.conf (LIVE_USER_FULLNAME)." },
      { titulo: "Docklike e relógio não aplicavam a configuração desejada", detalhe: "O docklike-3.rc passou a usar o cabeçalho [user] e a configuração final (indicadores em pontos, cores ativo #99c1f1 e inativo #c0bfbc). O relógio usava o layout 'hora e data'; agora usa o layout só hora (digital-layout=3), mantendo a data no tooltip." },
    ] },
    { versao: "2026.12.20-2", data: "20/12/2026", correcoes: [
      { titulo: "Painel XFCE reorganizado com novo layout e tamanho fixo", detalhe: "Painel e bandeja configurados com ícones fixos de 21 px (tamanho automático desligado, linha única, itens visíveis por padrão e sem ícones quadrados ou simbólicos). Relógio exibe apenas a hora (%R), mantendo a data no tooltip. Nova ordem: Menu Moderno, separador tipo alça, Docklike, separador expansível transparente, bandeja, separador transparente, PulseAudio, Notificações, Relógio e separador transparente final." },
      { titulo: "Tasklist padrão substituído pelo Docklike", detalhe: "Adiciona xfce4-docklike-plugin (v0.5.1) e remove o tasklist padrão. Configurado via docklike-3.rc no skel com botão do meio em 'Fechar tudo', indicadores em retângulos com posição automática, cor do tema desligada (ativo #99c1f1, inativo #c0bfbc) e todas as caixas desmarcadas." },
      { titulo: "Logo do Debian ainda podia voltar após atualizações", detalhe: "O agbara-apply-logos usava find -newer, que perdia arquivos cuja data de modificação era preservada pelo dpkg. Trocado por -cnewer para detectar qualquer logo substituída após o logos.stamp." },
      { titulo: "Parâmetros de boot não eram reaproveitados no bootloader", detalhe: "O hook 9100-agbara-bootloader agora lê a linha linux tanto em boot/grub/grub.cfg quanto em live.cfg (mantendo o fallback DEFAULT_APPEND) e seleciona o kernel mais recente via sort -V | tail -n1." },
      { titulo: "Download da chave do repositório APT mais robusto", detalhe: "Em 0050-agbara-apt-repo, substitui o pipe curl | gpg (sem pipefail no sh) por arquivo temporário e faz o hook falhar se a conversão gerar arquivo vazio." },
      { titulo: "Firmwares de rede adicionados explicitamente", detalhe: "Inclui firmware-realtek, firmware-iwlwifi, firmware-atheros, firmware-brcm80211 e firmware-mediatek na lista de pacotes (placas Broadcom antigas que usam driver wl ainda requerem broadcom-sta-dkms, não incluído)." },
      { titulo: "Versão do papirus-folders fixada", detalhe: "Fixado na tag v1.14.0 (commit 0f838ee), com suporte à troca de versão pela variável PAPIRUS_FOLDERS_REF." },
      { titulo: "Conffiles do sistema preservados contra conflitos em upgrades", detalhe: "initramfs.conf trocado por conf.d/agbara-keymap.conf (KEYMAP=y, mantendo MODULES=most e COMPRESS=zstd); lista /etc/initramfs-tools/modules movida para /usr/share/initramfs-tools/modules.d/agbara; novo hook 0940-divert-conffiles usa dpkg-divert (.distrib) para lightdm-gtk-greeter.conf e xfce4-desktop.xml." },
      { titulo: "Limpeza de build e hooks obsoletos", detalhe: "Remove o bloco agbara-iso-report de build.sh, o hook 9997 e as respectivas entradas do .gitignore." },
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

  const QTD_RECENTES = 5; // quantos builds aparecem no index

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const ancora = (b) => "build-" + b.versao;

  const montar = (destino, builds) => builds.forEach((b, i) => {
    const d = el("details", "build");
    d.id = ancora(b);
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
    destino.append(d);
  });

  // index.html: só os builds mais recentes
  const recentes = document.getElementById("recentes");
  if (recentes) montar(recentes, BUILDS.slice(0, QTD_RECENTES));

  // correcoes.html: histórico completo
  const log = document.getElementById("log");
  if (!log) return;
  montar(log, BUILDS);

  // Abre e mostra o build indicado no endereço (ex.: #build-2026.12.22)
  const abrirAlvo = () => {
    const alvo = document.getElementById(location.hash.slice(1));
    if (!alvo) return;
    alvo.open = true;
    alvo.scrollIntoView();
  };
  window.addEventListener("hashchange", abrirAlvo);
  abrirAlvo();
})();