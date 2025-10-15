@echo off
echo ========================================
echo Configuration du pare-feu pour l'API
echo Erosion Cotiere Mobile
echo ========================================
echo.

echo Demarrage du serveur...
start "Serveur API" python network_server.py

echo.
echo Ouverture du port 8000 dans le pare-feu...
echo (Requiert des privileges administrateur)
echo.

powershell -Command "Start-Process PowerShell -ArgumentList '-ExecutionPolicy Bypass -File \"%~dp0open_firewall_port.ps1\"' -Verb RunAs"

echo.
echo ========================================
echo Configuration terminee!
echo.
echo Votre API est accessible sur:
echo - http://192.168.100.168:8000
echo - http://192.168.100.168:8000/docs
echo.
echo Pour tester depuis un autre PC:
echo curl http://192.168.100.168:8000
echo ========================================
pause
