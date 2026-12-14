$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$movellaPnpm = Get-Command pnpm -ErrorAction SilentlyContinue
if (-not $movellaPnpm) {
  $movellaRuntime = Get-ChildItem -Path "$env:ProgramFiles\WindowsApps\OpenAI.CodexPrimaryRuntime.*" -Directory -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
  if ($movellaRuntime) {
    $movellaNode = Join-Path $movellaRuntime.FullName 'dependencies\node\bin'
    $movellaFallback = Join-Path $movellaRuntime.FullName 'dependencies\bin\fallback'
    $env:Path = "$movellaNode;$movellaFallback;$env:Path"
    $movellaPnpm = Get-Command pnpm -ErrorAction SilentlyContinue
  }
}
if (-not $movellaPnpm) { throw 'Instala Node.js 22.12 o superior y pnpm 11; luego ejecuta pnpm install y pnpm dev.' }
if (-not (Test-Path -LiteralPath 'node_modules')) { & $movellaPnpm.Source install --frozen-lockfile; if ($LASTEXITCODE -ne 0) { throw 'La instalación de dependencias no pudo completarse.' } }
Write-Host 'MOVELLA: abre http://127.0.0.1:5174/ y mantén esta ventana abierta.'
& $movellaPnpm.Source dev

