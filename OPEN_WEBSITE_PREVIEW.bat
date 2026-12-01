@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 website_preview.py
  if not errorlevel 1 exit /b 0
)
where python >nul 2>nul
if not errorlevel 1 (
  python website_preview.py
  exit /b
)
echo Python 3 is required for the local HTTP preview.
pause
