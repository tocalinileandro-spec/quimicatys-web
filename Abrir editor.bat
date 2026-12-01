@echo off
title Editor Quimicatys
cd /d "%~dp0"

rem Node: usa el portable de la carpeta .tools si existe; si no, el instalado en la PC.
set "NODE=%~dp0..\.tools\node\node.exe"
if not exist "%NODE%" set "NODE=node"

if not exist "node_modules" (
  echo Instalando dependencias por unica vez...
  call "%~dp0..\.tools\node\npm.cmd" install || call npm install
)

echo Iniciando la vista previa del sitio...
start "Quimicatys - vista previa (no cerrar)" /min "%NODE%" node_modules\next\dist\bin\next dev -p 3000

echo Iniciando el editor...
start "Quimicatys - editor (no cerrar)" /min "%NODE%" scripts\editor\servidor.mjs

timeout /t 8 /nobreak >nul
start "" http://localhost:4000
echo.
echo Listo. El editor se abrio en el navegador: http://localhost:4000
echo Para cerrar todo, cerra las ventanas "Quimicatys - vista previa" y "Quimicatys - editor".
timeout /t 5 >nul
