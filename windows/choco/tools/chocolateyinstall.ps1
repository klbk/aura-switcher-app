$ErrorActionPreference = 'Stop'
$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$base = 'https://github.com/klbk/aura-switcher/releases/download/v0.15-beta'
if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') {
  $url = "$base/AURA-Switcher-windows-arm64.exe"
  $sha = 'd6c7057d99d0956699c26a3474deee3a13ba5dadddf71dc5ca8d0dc0f07f4a82'
} else {
  $url = "$base/AURA-Switcher-windows-x64.exe"
  $sha = 'db517a529197462cbee3edb65bf3742e1b2dc21a76bd13eec6331474ac782f93'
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
