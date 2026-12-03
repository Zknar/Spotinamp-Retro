@echo off
setlocal DisableDelayedExpansion
title Spotinamp-Retro by DNar - Uninstall

set "themeTarget=%APPDATA%\spicetify\Themes\Spotinamp-Retro"
set "spicetify="

call :findSpicetify
if not defined spicetify goto :noSpicetify

echo.
echo This will restore standard unmodified Spotify (spicetify restore),
echo remove the Spotinamp-Retro theme folder, and remove the Desktop shortcut.
echo Note: this also disables any other Spicetify themes or extensions.
echo.
choice /C YN /M "Continue and restore standard Spotify"
if errorlevel 2 (
    echo Cancelled.
    pause
    exit /b 0
)

echo.
"%spicetify%" restore
if errorlevel 1 goto :failed

call :removeTheme
if errorlevel 1 goto :cleanupFailed

echo.
echo Standard Spotify has been restored and Spotinamp-Retro has been removed.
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

:noSpicetify
echo.
echo Spicetify was not found on this PC.
call :removeTheme
if errorlevel 1 goto :cleanupFailed

echo If Spotify still looks modified, reinstall Desktop Spotify from:
echo https://www.spotify.com/download/windows/
pause
exit /b 1

:removeTheme
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $exe=Join-Path $env:themeTarget 'Spotinamp-Retro.exe'; Get-Process -Name Spotinamp-Retro -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe } | ForEach-Object { $_.Kill(); $_.WaitForExit() }"
if errorlevel 1 exit /b 1
if exist "%themeTarget%\" rmdir /S /Q "%themeTarget%"
if exist "%themeTarget%\" exit /b 1
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $link=Join-Path ([Environment]::GetFolderPath('Desktop')) 'Spotinamp-Retro.lnk'; if(Test-Path -LiteralPath $link){Remove-Item -LiteralPath $link -Force}"
exit /b %errorlevel%

:cleanupFailed
echo Could not completely remove Spotinamp-Retro. Check the error above.
pause
exit /b 1

:failed
echo.
echo Restore failed. Check the message above.
pause
exit /b 1
