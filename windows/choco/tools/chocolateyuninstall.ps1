Remove-Item (Join-Path ([Environment]::GetFolderPath('CommonPrograms')) 'AURA Switcher.lnk') -ErrorAction SilentlyContinue
# what «Run as administrator» added: its tasks and its copy
Get-ScheduledTask -TaskPath '\' -TaskName 'AURA Switcher (*' -ErrorAction SilentlyContinue | Unregister-ScheduledTask -Confirm:$false
Remove-Item (Join-Path $env:ProgramFiles 'AURA Switcher') -Recurse -Force -ErrorAction SilentlyContinue
