$ErrorActionPreference = 'Stop'
$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$base = 'https://github.com/klbk/aura-switcher/releases/download/v0.14-beta'
if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') {
  $url = "$base/AURA-Switcher-windows-arm64.exe"
  $sha = '35dab44bef7a62cf0c922848707f6c612115fb424a4ea01b255e0460a3694608'
} else {
  $url = "$base/AURA-Switcher-windows-x64.exe"
  $sha = '3d872d5eaadda1fd6d0625bfef672af1831d4f2b27b2aef113ea5cb20341e8bc'
}
$exe = Join-Path $toolsDir 'aura-switcher.exe'
Get-ChocolateyWebFile -PackageName $env:ChocolateyPackageName -FileFullPath $exe `
  -Url $url -Checksum $sha -ChecksumType 'sha256'
# GUI program: the shim must not wait for it
Set-Content -Path "$exe.gui" -Value ''
Install-ChocolateyShortcut -ShortcutFilePath (Join-Path ([Environment]::GetFolderPath('CommonPrograms')) 'AURA Switcher.lnk') -TargetPath $exe
# «Run as administrator» keeps its own copy in Program Files: update it too
$admin = Join-Path $env:ProgramFiles 'AURA Switcher\AURA Switcher.exe'
if (Test-Path $admin) { Copy-Item $exe $admin -Force }
