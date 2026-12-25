param(
  [string]$Message = "chore: update EnglishFlow"
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

Write-Host "1/3 Verificando build de produccion..." -ForegroundColor Cyan
$env:GITHUB_PAGES = "true"
npm.cmd run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "2/3 Guardando cambios en git (cuenta ixnds)..." -ForegroundColor Cyan
git add .
$status = git status --porcelain
if ($status) {
  git commit -m $Message
} else {
  Write-Host "Sin cambios nuevos para commit." -ForegroundColor Yellow
}

Write-Host "3/3 Subiendo a GitHub (ixnds/englishflow)..." -ForegroundColor Cyan
git push -u origin main

Write-Host "Listo! GitHub Actions actualizara https://ixnds.github.io/englishflow/ en ~1 min." -ForegroundColor Green
