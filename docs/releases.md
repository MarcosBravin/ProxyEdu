---
layout: page
permalink: /releases/
section: releases
release_script: true
title: Releases e downloads
description: Downloads oficiais, notas de versão, assinaturas e hashes SHA-256 do ProxyEdu.
eyebrow: DISTRIBUIÇÃO OFICIAL / CANAL STABLE
intro: Encontre o instalador, os pacotes de atualização e as evidências de integridade em uma única página.
meta_title: Versão atual
meta:
  - v2026.2.4.1
  - Publicada em 19 de agosto de 2026
  - Canal Stable
toc:
  - id: versao-atual
    label: 1. Versão atual
  - id: downloads
    label: 2. Downloads
  - id: integridade
    label: 3. Integridade
  - id: notas
    label: 4. Notas completas
  - id: historico
    label: 5. Histórico
---

<div class="release-dashboard" id="versao-atual">
  <div class="release-dashboard-main">
    <span class="release-channel">STABLE · SEGURANÇA E EVOLUÇÃO COMERCIAL</span>
    <h2 id="release-version">v2026.2.4.1</h2>
    <p id="release-summary">Atualização de manutenção, segurança e estabilidade do painel, preservando a compatibilidade com instalações existentes.</p>
    <div class="release-actions">
      <a id="release-setup" class="primary-action" href="https://github.com/MarcosBravin/ProxyEdu/releases/download/v2026.2.4.1/ProxyEdu-Setup-v2026.2.4.1.exe">Baixar instalador</a>
      <a id="release-github" class="secondary-action on-dark" href="https://github.com/MarcosBravin/ProxyEdu/releases/tag/v2026.2.4.1">Ver no GitHub ↗</a>
    </div>
    <p class="api-note" id="release-api-status" aria-live="polite">Consultando a release oficial no GitHub…</p>
  </div>
  <div class="release-metrics" aria-label="Evidências da versão">
    <div><strong id="release-test-count">409</strong><span>testes aprovados</span></div>
    <div><strong id="release-asset-count">6</strong><span>artefatos oficiais</span></div>
    <div><strong id="release-failure-count">0</strong><span>falhas ou testes ignorados</span></div>
  </div>
</div>

## 2. Downloads oficiais
{: #downloads }

Use o instalador para uma instalação completa. Os pacotes separados atendem ao AutoUpdate e a cenários administrativos específicos.

<div class="release-download-grid" id="release-assets" aria-live="polite">
  <a href="https://github.com/MarcosBravin/ProxyEdu/releases/download/v2026.2.4.1/ProxyEdu-Setup-v2026.2.4.1.exe"><strong>Instalador Windows</strong><span>ProxyEdu-Setup-v2026.2.4.1.exe · 60,4 MB</span></a>
  <a href="https://github.com/MarcosBravin/ProxyEdu/releases/download/v2026.2.4.1/ProxyEdu.Client-v2026.2.4.1.zip"><strong>ProxyEdu Client</strong><span>ProxyEdu.Client-v2026.2.4.1.zip · 65,1 MB</span></a>
  <a href="https://github.com/MarcosBravin/ProxyEdu/releases/download/v2026.2.4.1/ProxyEdu.Server-v2026.2.4.1.zip"><strong>ProxyEdu Server</strong><span>ProxyEdu.Server-v2026.2.4.1.zip · 51,6 MB</span></a>
  <a href="https://github.com/MarcosBravin/ProxyEdu/releases/download/v2026.2.4.1/update-manifest.json"><strong>Manifesto</strong><span>update-manifest.json · 1,1 KB</span></a>
</div>

## 3. Integridade — SHA-256
{: #integridade }

Compare o hash do arquivo baixado antes da instalação, especialmente quando ele foi transportado por outro sistema ou mídia.

<div class="release-integrity-table" role="region" aria-label="Hashes SHA-256 dos artefatos" tabindex="0">
  <table>
    <thead><tr><th>Artefato</th><th>SHA-256</th></tr></thead>
    <tbody id="release-hashes">
      <tr><td><code>ProxyEdu-Setup-v2026.2.4.1.exe</code></td><td><code>E474CED98C8128B48AC9AED288EB32B01C44FBFD8D9320901D4C136150DC15AD</code></td></tr>
      <tr><td><code>ProxyEdu.Client-v2026.2.4.1.sig</code></td><td><code>A9CE63F6F7405BCD1ECA1C7E8B91435D7178B3EE2A979755EE388EE5FBEA1BFA</code></td></tr>
      <tr><td><code>ProxyEdu.Client-v2026.2.4.1.zip</code></td><td><code>458AC51112833F7411E211A6B037B71EDA3B260B51AD5AF1E31CD4C3F7E4CC36</code></td></tr>
      <tr><td><code>ProxyEdu.Server-v2026.2.4.1.sig</code></td><td><code>3BCB87E2C13D390925D76C49DECB8AB721EF54384A26818E53C75686AB331FBC</code></td></tr>
      <tr><td><code>ProxyEdu.Server-v2026.2.4.1.zip</code></td><td><code>27E4DBD8BC4A3A9FBFFB266BA85C165C934C5414D48942A52BFBE926EDD32BB1</code></td></tr>
      <tr><td><code>update-manifest.json</code></td><td><code>83F51A1FB9B250DD7035F6BCF631C7385ADA3AC7860F26DC31E99EFB3F552AD4</code></td></tr>
    </tbody>
  </table>
</div>

No PowerShell, calcule o hash com:

```powershell
Get-FileHash .\ProxyEdu-Setup-v2026.2.4.1.exe -Algorithm SHA256
```

## 4. Notas completas da release
{: #notas }

O conteúdo abaixo é substituído pela nota Markdown da release mais recente assim que a consulta oficial ao GitHub é concluída.

<div id="release-notes" class="release-notes" aria-live="polite" markdown="1">
### Destaques da v2026.2.4.1

- painel reorganizado para reduzir regressões em futuras mudanças;
- proteção do navegador e tratamento consistente de falhas;
- permissões e configurações essenciais centralizadas;
- tema escuro corrigido na navegação lateral.

### Compatibilidade

A versão preserva usuários, regras, grupos, dispositivos, seats, licenças e configurações existentes. HTTP 5000, HTTPS 5443 e proxy 8888 mantêm a compatibilidade com os Clients atuais.
</div>

<div class="warning-box" markdown="1">
**Antes de atualizar:** mantenha backup da configuração e do diretório de dados, confirme espaço livre e use apenas os artefatos oficiais desta página ou do GitHub.
</div>

## 5. Histórico e procedência
{: #historico }

O histórico completo, incluindo versões anteriores e seus artefatos, permanece na [área oficial de Releases do GitHub](https://github.com/MarcosBravin/ProxyEdu/releases).

Nenhuma chave privada de licenciamento ou credencial administrativa é distribuída nos pacotes. Assinaturas e hashes comprovam integridade e procedência, mas não substituem a proteção do sistema operacional e do canal de distribuição.
