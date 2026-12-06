@echo off
setlocal
echo Removing YA Tahwel for this Windows account...
msiexec.exe /x "{E5D4B251-FC7B-4C7F-BBE7-77446A9EE504}"
exit /b %errorlevel%
