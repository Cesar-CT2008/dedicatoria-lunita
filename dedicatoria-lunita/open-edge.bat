@echo off
set "ROOT=%~dp0"
set "FILE=%ROOT%index.html"
set "EDGE1=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE2=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
set "EDGE3=%LOCALAPPDATA%\Microsoft\Edge\Application\msedge.exe"

if exist "%EDGE1%" (
    start "" "%EDGE1%" "%FILE%"
) else if exist "%EDGE2%" (
    start "" "%EDGE2%" "%FILE%"
) else if exist "%EDGE3%" (
    start "" "%EDGE3%" "%FILE%"
) else (
    echo Microsoft Edge no se encontro en este equipo.
    pause
)
