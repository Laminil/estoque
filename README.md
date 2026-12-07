# Controle de Estoque · LAMINIL

Casca instalável (PWA) do app de locais de estoque. O app de verdade roda no Google Apps Script,
sobre a planilha "Controle de Estoque · LAMINIL"; esta página só abre ele em tela cheia, com ícone e cor da LAMINIL.

- `index.html` – abre o app do Apps Script (endereço em `APP_URL`)
- `manifest.webmanifest` – nome, cor laranja e ícones para instalar no celular
- `sw.js` – guarda a casca para abrir rápido
- `icones/` – ícone "L" preto no laranja e logo

Quando o código do Apps Script mudar, publique **Nova versão na mesma implantação**: o endereço não muda e este repositório não precisa ser alterado.
