@echo off
pushd "%~dp0"
python repack.py
if errorlevel 1 (
  echo Build failed. Check the error above.
) else (
  echo Inspection cards updated. Refresh the rig viewer with Ctrl+F5.
)
popd
pause
