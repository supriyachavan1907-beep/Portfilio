@echo off
set GIT_PATH="C:\Users\Supriya\AppData\Local\GitHubDesktop\app-3.5.4\resources\app\git\cmd\git.exe"
echo Using Git from: %GIT_PATH%

echo Initializing Git...
%GIT_PATH% init
%GIT_PATH% add .
%GIT_PATH% commit -m "Initial commit - Portfolio V2"

echo Setting remote...
%GIT_PATH% remote remove origin 2>nul
%GIT_PATH% remote add origin https://github.com/supriyachavan1907-beep/Portfilio.git
%GIT_PATH% branch -M main

echo Pushing to GitHub...
echo (You might need to log in if a window pops up)
%GIT_PATH% push -u origin main --force

echo.
echo ==========================================
echo DONE! Code has been sent to GitHub.
echo ==========================================
echo.
echo NEXT STEP:
echo 1. Go to: https://github.com/supriyachavan1907-beep/Portfilio/settings/pages
echo 2. Under "Branch", select "main" and click "Save".
echo 3. Wait 2 minutes then visit: https://supriyachavan1907-beep.github.io/Portfilio/
echo.
pause
