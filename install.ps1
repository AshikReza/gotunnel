param(
    [string]$InstallDir = (Join-Path $env:LOCALAPPDATA "GoTunnel"),
    [switch]$NoLaunch
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$repo = "AshikReza/gotunnel"
$url = "https://github.com/$repo/releases/latest/download/GoTunnel.exe"
$exePath = Join-Path $InstallDir "GoTunnel.exe"

Write-Host "Installing GoTunnel to $InstallDir..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null

Invoke-WebRequest -Uri $url -OutFile $exePath -UseBasicParsing

# Create a Desktop shortcut for quick access
$desktop = [Environment]::GetFolderPath("Desktop")
if ($desktop) {
    $shell = New-Object -ComObject WScript.Shell
    $shortcut = $shell.CreateShortcut((Join-Path $desktop "GoTunnel.lnk"))
    $shortcut.TargetPath = $exePath
    $shortcut.WorkingDirectory = $InstallDir
    $shortcut.Description = "GoTunnel - Instant Localhost Sharing"
    $shortcut.Save()
}

Write-Host "Installed: $exePath" -ForegroundColor Green

if (-not $NoLaunch) {
    Start-Process -FilePath $exePath
}
