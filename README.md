# Agbara Linux

Força e simplicidade. Debian unstable (sid) com XFCE, tema Arc-Dark e ícones Papirus Nord.

| Desktop | Instalador |
| :---: | :---: |
| ![Desktop](images/desktop.png) | ![Instalador](images/instalador.png) |
| Loja e Catálogo | Fastfetch |
| ![Loja e Catálogo](images/loja-catalogo.png) | ![Terminal](images/terminal.png) |
## Baixar

Devido ao limite de 2 GB por arquivo do GitHub, a ISO foi dividida em duas partes.

1. Baixe **ambos os arquivos** (`.001` e `.002`) disponíveis em releases para a mesma pasta.
2. Extraia apenas a primeira parte:
   ```bash
   7z x agbara-linux-2027.01.02-amd64.7z.001
   ```
3. Confira o SHA-256 da ISO extraída usando o arquivo `sha256sums.txt`.

## Instalar

Grave no pendrive, trocando `/dev/sdX` pelo dispositivo certo (veja com `lsblk`). **Tudo nele será apagado.**

```bash
sudo dd if=agbara-linux-2027.01.02-amd64.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Inicie o computador pelo pendrive e use o instalador da sessão live.

## Aviso

O sid é contínuo, e uma atualização pode quebrar algo. Guarde cópias dos seus arquivos.

Projeto independente, sem vínculo oficial com o Projeto Debian.
