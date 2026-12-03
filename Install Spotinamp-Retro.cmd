@echo off
setlocal DisableDelayedExpansion
title Spotinamp-Retro by DNar - Install

set "themeSource=%~dp0Spotinamp-Retro"
set "themeTarget=%APPDATA%\spicetify\Themes\Spotinamp-Retro"
set "spotifyExe=%APPDATA%\Spotify\Spotify.exe"
set "spotifyPrefs=%APPDATA%\Spotify\prefs"
set "spicetify="

for %%F in (color.ini user.css theme.js Tiny5-OFL.txt spotinamp-retro.ico) do (
    if not exist "%themeSource%\%%F" goto :missingFiles
)

:: 1. Check Desktop Spotify vs Microsoft Store Spotify
@REM Check the current user's Microsoft Store installation as well.
if not exist "%spotifyExe%" (
    powershell -NoProfile -Command "if (Get-AppxPackage -Name SpotifyAB.SpotifyMusic) { exit 0 }; exit 1"
    if errorlevel 1 goto :needSpotify
    set "spotifyPrefs=%LOCALAPPDATA%\Packages\SpotifyAB.SpotifyMusic_zpdnekdrzrea0\LocalState\Spotify\prefs"
)
if not exist "%spotifyPrefs%" goto :needSpotifyLogin

:: 2. Locate Spicetify (or offer to install it)
call :findSpicetify
if defined spicetify goto :installTheme

echo.
echo Spicetify was not found on this PC.
echo Spicetify is the open-source tool required to apply Spotinamp-Retro to Spotify.
echo Official site: https://spicetify.app
echo.
choice /C YN /M "Install official Spicetify now"
if errorlevel 2 goto :cancelledSpicetify

echo.
where winget >nul 2>&1
if not errorlevel 1 (
    echo Installing Spicetify via WinGet...
    winget install --id Spicetify.Spicetify --exact --accept-source-agreements --accept-package-agreements
) else (
    echo Installing Spicetify via official PowerShell installer...
    echo ^(If asked about Spicetify Marketplace, you can answer N.^)
    powershell -NoProfile -ExecutionPolicy Bypass -Command "iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex"
)

call :findSpicetify
if not defined spicetify goto :missingSpicetifyAfterInstall

:installTheme
echo.
echo Using Spicetify: "%spicetify%"
"%spicetify%" --version
if errorlevel 1 goto :failed

echo.
echo Installing Spotinamp-Retro (by DNar)...
echo Destination: "%themeTarget%"
echo.

if not exist "%themeTarget%\" mkdir "%themeTarget%"
if not exist "%themeTarget%\" goto :failed
for %%F in (color.ini user.css theme.js Tiny5-OFL.txt spotinamp-retro.ico) do (
    copy /Y "%themeSource%\%%F" "%themeTarget%\%%F" >nul
    if errorlevel 1 goto :failed
)

if not exist "%APPDATA%\spicetify\config-xpui.ini" (
    "%spicetify%" >nul 2>&1
)

"%spicetify%" config current_theme Spotinamp-Retro color_scheme Wired inject_css 1 replace_colors 1 inject_theme_js 1
if errorlevel 1 goto :failed
powershell -NoProfile -Command "$exe=Join-Path $env:themeTarget 'Spotinamp-Retro.exe'; Get-Process -Name Spotinamp-Retro -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe } | ForEach-Object { $_.Kill(); $_.WaitForExit() }"
set "framework=%WINDIR%\Microsoft.NET\Framework\v4.0.30319"
"%framework%\csc.exe" /nologo /target:winexe /out:"%themeTarget%\Spotinamp-Retro.exe" /reference:"%framework%\WPF\UIAutomationClient.dll" /reference:"%framework%\WPF\UIAutomationTypes.dll" /reference:"%framework%\WPF\WindowsBase.dll" "%~dp0WiredWindow.cs"
if errorlevel 1 goto :failed
"%spicetify%" backup apply
if errorlevel 1 goto :failed

start "" "%themeTarget%\Spotinamp-Retro.exe" --watch

:: 3. Create Desktop shortcut "Spotinamp-Retro" with the custom icon
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference = 'Stop'; $ws = New-Object -ComObject WScript.Shell; $desk = [Environment]::GetFolderPath('Desktop'); $lnk = $ws.CreateShortcut((Join-Path $desk 'Spotinamp-Retro.lnk')); $lnk.TargetPath = Join-Path $env:themeTarget 'Spotinamp-Retro.exe'; $lnk.Arguments = [char]34 + (Get-Command $env:spicetify).Source + [char]34; $lnk.WorkingDirectory = Join-Path $env:APPDATA 'Spotify'; $lnk.IconLocation = (Join-Path $env:APPDATA 'spicetify\Themes\Spotinamp-Retro\spotinamp-retro.ico') + ',0'; $lnk.Description = 'Spotinamp-Retro by DNar'; $lnk.Save()"
if errorlevel 1 goto :shortcutFailed

echo.
echo Spotinamp-Retro (by DNar) is installed!
echo A "Spotinamp-Retro" shortcut with the custom icon has been created on your Desktop.
echo Open Spotinamp-Retro (or Spotify) to see the theme.
echo To revert to standard Spotify anytime, run "Uninstall Spotinamp-Retro.cmd".
pause
exit /b 0

:findSpicetify
set "spicetify="
where spicetify >nul 2>&1
if not errorlevel 1 (
    set "spicetify=spicetify.exe"
    exit /b 0
)
if exist "%LOCALAPPDATA%\spicetify\spicetify.exe" (
    set "spicetify=%LOCALAPPDATA%\spicetify\spicetify.exe"
    exit /b 0
)
if exist "%LOCALAPPDATA%\Microsoft\WinGet\Links\spicetify.exe" (
    set "spicetify=%LOCALAPPDATA%\Microsoft\WinGet\Links\spicetify.exe"
    exit /b 0
)
for /d %%D in ("%LOCALAPPDATA%\Microsoft\WinGet\Packages\Spicetify.Spicetify_*") do (
    if exist "%%~D\spicetify.exe" (
        set "spicetify=%%~D\spicetify.exe"
        exit /b 0
    )
)
exit /b 1

:needSpotify
echo.
echo Desktop Spotify was not found at "%spotifyExe%".
echo Please install it from https://www.spotify.com/download/windows/ ,
echo open it and sign in once, then run this installer again.
goto :error

:needSpotifyLogin
echo.
echo Desktop Spotify is installed, but it looks like it has not been launched yet.
echo Please open Spotify, sign in to your account, wait a few seconds,
echo and then run this installer again.
goto :error

:missingFiles
echo Extract the entire ZIP first. Keep the Spotinamp-Retro folder beside this file.
goto :error

:cancelledSpicetify
echo.
echo Installation cancelled. You can install Spicetify manually from:
echo https://spicetify.app/docs/getting-started
echo Then run this installer again.
goto :error

:missingSpicetifyAfterInstall
echo.
echo Spicetify installation finished, but spicetify.exe was not found yet.
echo Try closing this window and running "Install Spotinamp-Retro.cmd" again.
echo If that does not help, install Spicetify manually:
echo https://spicetify.app/docs/getting-started
goto :error

:shortcutFailed
echo Spotinamp-Retro was installed, but the Desktop shortcut could not be created.
goto :error

:failed
echo.
echo Installation stopped. Check the message above and see START HERE.txt.

:error
echo.
pause
exit /b 1
