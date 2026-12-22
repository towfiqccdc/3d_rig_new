@echo off
cd /d "%~dp0"
python tools\update_hse.py
if errorlevel 1 (
 echo Update failed. Check the message above. Python needs openpyxl and Pillow.
 pause
 exit /b 1
)
echo Refresh the rig viewer to see your changes.
pause
