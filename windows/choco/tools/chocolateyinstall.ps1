$ErrorActionPreference = 'Stop'
$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$base = 'https://github.com/klbk/aura-switcher/releases/download/v0.11.7-beta'
if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') {
  $url = "$base/AURA-Switcher-windows-arm64.exe"
  $sha = '300c576fc93efdfd030aaffe58e6458f757c97482e61ff15cbfd7a4ff6af70e9'
} else {
  $url = "$base/AURA-Switcher-windows-x64.exe"
  $sha = 'de568213da76b356ed3bd1575251e2e8b0d04c53a73cc6779dce1215cb8e665b'
}
$exe = Join-Path $toolsDir 'aura-switcher.exe'
Get-ChocolateyWebFile -PackageName $env:ChocolateyPackageName -FileFullPath $exe `
  -Url $url -Checksum $sha -ChecksumType 'sha256'
# GUI program: the shim must not wait for it
Set-Content -Path "$exe.gui" -Value ''
Install-ChocolateyShortcut -ShortcutFilePath (Join-Path ([Environment]::GetFolderPath('CommonPrograms')) 'AURA Switcher.lnk') -TargetPath $exe
