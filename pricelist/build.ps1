# Renders pricelist.html to A4 PDFs with headless Microsoft Edge.
# Usage (PowerShell, from anywhere):  powershell -ExecutionPolicy Bypass -File pricelist\build.ps1
$ErrorActionPreference = 'Stop'
$dir  = $PSScriptRoot
$out  = Join-Path $dir 'output'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$prof = Join-Path $env:TEMP 'alloyra-pricelist-edge'
New-Item -ItemType Directory -Force $out | Out-Null
$base = 'file:///' + ((Join-Path $dir 'pricelist.html') -replace '\\', '/' -replace ' ', '%20')
$jobs = @{ '202' = 'alloyra-ss202-pricelist-template.pdf'; '304' = 'alloyra-ss304-316-pricelist-FINAL.pdf' }
foreach ($g in $jobs.Keys) {
  $pdf = Join-Path $out $jobs[$g]
  $args = @('--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=20000',
            "--user-data-dir=$prof", "--print-to-pdf=`"$pdf`"", "`"$base`?g=$g`"")
  Start-Process -FilePath $edge -ArgumentList $args -Wait -NoNewWindow | Out-Null
  Write-Output "built $pdf"
}
