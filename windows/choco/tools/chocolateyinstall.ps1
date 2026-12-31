$ErrorActionPreference = 'Stop'
$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$base = 'https://github.com/klbk/aura-switcher/releases/download/v0.16-beta'
if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') {
  $url = "$base/AURA-Switcher-windows-arm64.exe"
  $sha = 'bbfd7cd61df0c7ad70faae3ef3bc445d846f9fb5d0f5d7e6b0825d1b69a83059'
} else {
  $url = "$base/AURA-Switcher-windows-x64.exe"
  $sha = 'c4fb6c34ca3cfe93c328069160f9b0907c7e45fdfcbbdfc5032313d1bc992772'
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
