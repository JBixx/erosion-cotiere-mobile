@echo off
echo ========================================
echo   SERVEUR UNIFIE - EROSION COTIERE
echo ========================================
echo.

cd /d "%~dp0"

echo Verification de l'environnement virtuel...
if not exist "venv\Scripts\python.exe" (
    echo ERREUR: Environnement virtuel non trouve
    echo Veuillez executer: python -m venv venv
    pause
    exit /b 1
)

echo Demarrage du serveur unifie...
echo URL: http://192.168.100.168:8000
echo Documentation: http://192.168.100.168:8000/docs
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

venv\Scripts\python.exe start_unified.py

pause
