@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>nul
if not errorlevel 1 goto run_python

where py >nul 2>nul
if not errorlevel 1 goto run_py

echo Python 3 is required to host VadoBus on your Wi-Fi.
echo Install Python 3, then double-click this file again.
pause
exit /b 1

:run_python
python "%~dp0mobile_server.py"
goto finished

:run_py
py -3 "%~dp0mobile_server.py"

:finished
pause
