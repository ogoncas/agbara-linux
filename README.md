# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

## Baixar

[**agbara-linux-amd64.hybrid.iso**](https://github.com/ogoncas/agbara-linux/releases/download/v2026.12.12/agbara-linux-amd64.hybrid.iso) · versão 2026.12.12 · 64 bits

```
SHA-256: f76b25b71e6850f0b3a999f2cfb2f638b5306b8eadaf54ea4aae7362768a729b
```

## Instalar

Confira o arquivo:

```bash
echo "f76b25b71e6850f0b3a999f2cfb2f638b5306b8eadaf54ea4aae7362768a729b  agbara-linux-amd64.hybrid.iso" | sha256sum -c
```

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-amd64.hybrid.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
