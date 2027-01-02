# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

| Desktop | Instalador |
| :---: | :---: |
| ![Desktop](images/desktop.png) | ![Instalador](images/instalador.png) |
| Loja e Catálogo | Fastfetch |
| ![Loja e Catálogo](images/loja-catalogo.png) | ![Terminal](images/terminal.png) |
## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2027.01.01-2/agbara-linux-amd64.hybrid.iso) · versão 2027.01.01-2 · 2.0 GB · 64 bits

```
SHA-256: 78d69a443b13d81e1e118228092dedcbe8e5eb4366b6ebc8528f0c7674182c2a
```

## Instalar

Confira o arquivo:

```bash
echo "78d69a443b13d81e1e118228092dedcbe8e5eb4366b6ebc8528f0c7674182c2a  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
