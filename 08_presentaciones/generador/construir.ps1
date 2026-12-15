param([string]$Salida, [string]$Contenido = 'ejemplo.js', [switch]$Tech, [switch]$Claro, [ValidateSet('', 'uniforme', 'sin', 'abierto')][string]$Bordes = '')
# -Contenido: archivo de diapositivas (ejemplo.js = presentación de ejemplo)
# -Tech: variación con fondo y tarjetas «dark tech» (v3), en exploración
$env:WEMASS_TECH = if ($Tech) { '1' } else { '' }
$env:WEMASS_BORDES = $Bordes
$env:WEMASS_CLARO = if ($Claro) { '1' } else { '' }
if (-not $Salida) { $Salida = Join-Path $PSScriptRoot ([IO.Path]::GetFileNameWithoutExtension($Contenido) + $(if ($Claro) { '_Claro' } else { '_Oscuro' }) + '.pptx') }
# Construye la presentación: pptxgenjs -> transiciones y animaciones -> PowerPoint lo guarda con las fuentes incrustadas.
# Necesita Node, Python con Pillow y PowerPoint. La primera vez: npm install (en esta carpeta).
$ErrorActionPreference = 'Stop'
$tmp = Join-Path $env:TEMP 'wemass-generador'
New-Item -ItemType Directory -Force $tmp | Out-Null
$base = Join-Path $tmp 'base.pptx'; $anim = Join-Path $tmp 'anim.pptx'
node (Join-Path $PSScriptRoot $Contenido) $base
if ($LASTEXITCODE) { throw "$Contenido ha fallado" }
python (Join-Path $PSScriptRoot 'transitions.py') $base $anim (Get-Content (Join-Path $tmp 'base.secciones.txt'))
if ($LASTEXITCODE) { throw 'transitions.py ha fallado' }
$Salida = [IO.Path]::GetFullPath($Salida)
$app = New-Object -ComObject PowerPoint.Application
foreach ($p in @($app.Presentations)) { if ($p.FullName -eq $Salida) { throw "Cierra $Salida en PowerPoint antes de construir" } }
$p = $app.Presentations.Open($anim, $false, $false, $false)
$p.SaveAs($Salida, 24, -1)   # 24 = pptx; -1 = incrustar fuentes
$p.Close()
if ($app.Presentations.Count -eq 0) { $app.Quit() }
"Guardado: $Salida"
