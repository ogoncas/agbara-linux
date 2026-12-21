# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2026.12.21/agbara-linux-amd64.hybrid.iso) · versão 2026.12.21 · 2,0 GB · 64 bits

```
SHA-256: e469682b4ed3c6041894f8c2ef27761c1c6ba6337b0beee208f43fc00b5c457c
```

## Instalar

Confira o arquivo:

```bash
echo "e469682b4ed3c6041894f8c2ef27761c1c6ba6337b0beee208f43fc00b5c457c  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
