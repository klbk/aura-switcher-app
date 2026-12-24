$ErrorActionPreference = 'Stop'
$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$base = 'https://github.com/klbk/aura-switcher/releases/download/v0.13-beta'
if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') {
  $url = "$base/AURA-Switcher-windows-arm64.exe"
  $sha = 'fa7ee76a7ecab7663c02ee7289099fb8aec05184cbf6d5df309d4baa3a5d2361'
} else {
  $url = "$base/AURA-Switcher-windows-x64.exe"
  $sha = '0c54457e10e7d5923f2f56bbb22e174024db15401305d6b47a625fface3005c4'
}
$exe = Join-Path $toolsDir 'aura-switcher.exe'
Get-ChocolateyWebFile -PackageName $env:ChocolateyPackageName -FileFullPath $exe `
  -Url $url -Checksum $sha -ChecksumType 'sha256'
# GUI program: the shim must not wait for it
Set-Content -Path "$exe.gui" -Value ''
Install-ChocolateyShortcut -ShortcutFilePath (Join-Path ([Environment]::GetFolderPath('CommonPrograms')) 'AURA Switcher.lnk') -TargetPath $exe
