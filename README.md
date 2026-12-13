# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2026.12.13/agbara-linux-amd64.hybrid.iso) · versão 2026.12.13 · 1,85 GB · 64 bits

```
SHA-256: d06edc67dc68541de8ab59cd44bfe3dfcde4cd137c7ef68f9e89fca4d98a91b1
```

## Instalar

Confira o arquivo:

```bash
echo "d06edc67dc68541de8ab59cd44bfe3dfcde4cd137c7ef68f9e89fca4d98a91b1  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
