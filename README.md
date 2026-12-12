# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2026.12.12-2/agbara-linux-amd64.hybrid.iso) · 2º versão 2026.12.12 · 64 bits

```
SHA-256: 1dfedacc1c05beb4e4d5128e76fc68554e61f732f09885d017784d52df5fefd1
```

## Instalar

Confira o arquivo:

```bash
echo "1dfedacc1c05beb4e4d5128e76fc68554e61f732f09885d017784d52df5fefd1  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
