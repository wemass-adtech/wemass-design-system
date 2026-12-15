param([string]$Deck, [string]$OutDir, [int]$Width = 1600)
# Exporta cada diapositiva a PNG con PowerPoint (sin LibreOffice en esta máquina)
New-Item -ItemType Directory -Force $OutDir | Out-Null
Get-ChildItem $OutDir -Filter *.png | Remove-Item -Force
$app = New-Object -ComObject PowerPoint.Application
try {
  $pres = $app.Presentations.Open((Resolve-Path $Deck).Path, $true, $false, $false)
  $h = [int]($Width * $pres.PageSetup.SlideHeight / $pres.PageSetup.SlideWidth)
  foreach ($s in $pres.Slides) { $s.Export((Join-Path $OutDir ("s{0:D2}.png" -f $s.SlideIndex)), "PNG", $Width, $h) }
  "{0} slides, {1}x{2} pt" -f $pres.Slides.Count, $pres.PageSetup.SlideWidth, $pres.PageSetup.SlideHeight
  $pres.Close()
} finally { if ($app.Presentations.Count -eq 0) { $app.Quit() } }   # no cerrar lo que el usuario tenga abierto
