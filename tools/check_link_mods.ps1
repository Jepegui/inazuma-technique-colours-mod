# Checks app\link-mods.ps1 in a temporary folder (the app must be closed): powershell -File tools\check_link_mods.ps1 [path of another link-mods.ps1]
param([string]$Script = (Join-Path $PSScriptRoot '..\app\link-mods.ps1'))
$t = Join-Path ([IO.Path]::GetTempPath()) ('linkmods ' + [Guid]::NewGuid().ToString('N'))
$own = "$t\app\mods"; $game = "$t\game\mods"
$proc = $null; $failed = 0
function Check($name, $ok) { if ($ok) { "ok    $name" } else { "FAIL  $name"; $script:failed++ } }
try {
  foreach ($d in "$own\New", "$own\Broken", "$own\Elsewhere", "$own\Right", "$own\Real", "$game\Real", "$t\old\Broken", "$t\old\Elsewhere") { New-Item -ItemType Directory -Force $d | Out-Null; Set-Content "$d\mod.toml" $d }
  Set-Content "$t\game\nie.exe" ''
  Set-Content "$own\game-path.txt" $game -Encoding UTF8
  foreach ($n in 'Broken', 'Elsewhere') { New-Item -ItemType Junction -Path "$game\$n" -Target "$t\old\$n" | Out-Null }
  New-Item -ItemType Junction -Path "$game\Right" -Target "$own\Right" | Out-Null
  $made = (Get-Item "$game\Right" -Force).CreationTimeUtc
  Remove-Item "$t\old\Broken" -Recurse
  Copy-Item -LiteralPath $Script "$t\app\link-mods.ps1"
  $proc = Start-Process powershell -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$t\app\link-mods.ps1`"" -WindowStyle Hidden -PassThru
  Start-Sleep 10
  $note = Get-Content "$own\game-link.txt"
  foreach ($n in 'New', 'Broken', 'Elsewhere', 'Right') { Check "$n leads to the app's mod" ((Get-Content "$game\$n\mod.toml" -ErrorAction SilentlyContinue) -eq "$own\$n" -and $note -contains "linked $n") }
  Check 'a right link is not made again' ((Get-Item "$game\Right" -Force).CreationTimeUtc -eq $made)
  Check 'the folder an old link led to keeps its files' (Test-Path "$t\old\Elsewhere\mod.toml")
  Check 'a real folder is not touched' ((Get-Content "$game\Real\mod.toml") -eq "$game\Real" -and $note -contains 'exists Real')
}
finally {
  if ($proc) { Stop-Process -Id $proc.Id -ErrorAction SilentlyContinue }
  foreach ($n in 'New', 'Broken', 'Elsewhere', 'Right') { if (Test-Path "$game\$n") { cmd /c rmdir "$game\$n" } }
  Remove-Item $t -Recurse -Force -ErrorAction SilentlyContinue
}
exit $failed
