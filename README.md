# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2026.12.20-2/agbara-linux-amd64.hybrid.iso) · versão 2026.12.20 · 1,9 GB · 64 bits

```
SHA-256: 9f329b168732beac8b40bebcd308482cf207a8c2cbccb48ab20fc951bb6c7f39
```

## Instalar

Confira o arquivo:

```bash
echo "9f329b168732beac8b40bebcd308482cf207a8c2cbccb48ab20fc951bb6c7f39  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
