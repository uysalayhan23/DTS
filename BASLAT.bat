@echo off
setlocal EnableExtensions
title Devre Tasarim Studyosu v1.19.20 Baslatici

cd /d "%~dp0"
set "ROOT=%CD%\"
set "INDEX=%ROOT%dist\index.html"

rem Keep expanded paths out of parenthesized CMD blocks: extracted folder names
rem such as "DTS (1) & Test" must not affect command parsing.
if exist "%INDEX%" goto :index_found
echo.
echo HATA: dist\index.html bulunamadi.
echo ZIP arsivinin icinden dogrudan calistirilamaz.
echo ZIP dosyasini tamamen yeni ve bos bir klasore cikarin.
echo.
echo Beklenen dosya:
echo   "%INDEX%"
echo.
pause
exit /b 2

:index_found

rem Karisik/eski paketleri tarayici acilmadan once reddet.
rem Verify all five approved dashboard modules before launching.
rem Verify essential dashboard and editor markup before opening the browser.
findstr /C:"projectCards" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"folderStatus" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"dashboardOpen" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"homeBtn" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"safetyModal" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"safetyAcknowledge" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"componentLibrary" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"workspace" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"propertiesPanel" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"v20bop" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"control-card" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"building-card" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"panel-card" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"arduino-card" "%INDEX%" >nul 2>&1 || goto :stale_package
findstr /C:"tutorial-card" "%INDEX%" >nul 2>&1 || goto :stale_package
if not exist "%ROOT%dist\startup-diagnostics.js" goto :stale_package
if not exist "%ROOT%dist\studio.js" goto :stale_package
findstr /C:"window.DTSStudio" "%ROOT%dist\studio.js" >nul 2>&1 || goto :stale_package
if not exist "%ROOT%dist\app.js" goto :stale_package
if not exist "%ROOT%dist\workspaces.js" goto :stale_package
if not exist "%ROOT%dist\project-store.js" goto :stale_package
if not exist "%ROOT%dist\safety.js" goto :stale_package

rem Tani/smoke modu: tarayici acmadan tum paket on-kontrollerinin gectigini kanitlar.
if /I "%DTS_LAUNCHER_TEST%"=="1" (
  echo DTS_LAUNCHER_SMOKE_OK
  exit /b 0
)

echo.
echo Devre Tasarim Studyosu aciliyor...
echo.

rem Tek uygulama hedefi dogrudan dist/index.html dosyasidir.
rem Ornek: file:///C:/Users/.../Devre-Tasarim-Studyo-1.19.20/dist/index.html
set "FILEURL=file:///%INDEX:\=/%"

rem Windows HTML association can report success without opening the application.
rem Prefer the installed Edge executable; preserve '#' by using the actual local path.
set "BROWSER="

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not defined BROWSER if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not defined BROWSER if exist "%LocalAppData%\Microsoft\Edge\Application\msedge.exe" set "BROWSER=%LocalAppData%\Microsoft\Edge\Application\msedge.exe"

if not defined BROWSER if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined BROWSER if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined BROWSER if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "BROWSER=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if not defined BROWSER if exist "%ProgramFiles%\Mozilla Firefox\firefox.exe" set "BROWSER=%ProgramFiles%\Mozilla Firefox\firefox.exe"
if not defined BROWSER if exist "%ProgramFiles(x86)%\Mozilla Firefox\firefox.exe" set "BROWSER=%ProgramFiles(x86)%\Mozilla Firefox\firefox.exe"

if not defined BROWSER (
  where msedge.exe >nul 2>&1
  if not errorlevel 1 set "BROWSER=msedge.exe"
)
if not defined BROWSER (
  where chrome.exe >nul 2>&1
  if not errorlevel 1 set "BROWSER=chrome.exe"
)
if not defined BROWSER (
  where firefox.exe >nul 2>&1
  if not errorlevel 1 set "BROWSER=firefox.exe"
)

rem Browser paths can contain "(x86)" and the index path can contain "(1)".
rem Do not expand either variable inside a parenthesized IF block.
if not defined BROWSER goto :try_default_html
echo Tarayici dogrudan baslatiliyor: "%BROWSER%"
for %%I in ("%BROWSER%") do set "BROWSER_NAME=%%~nxI"
if /I "%BROWSER_NAME%"=="msedge.exe" goto :chromium_launch
if /I "%BROWSER_NAME%"=="chrome.exe" goto :chromium_launch
start "" "%BROWSER%" --new-window "%INDEX%"
goto :check_direct_launch

:chromium_launch
rem Avoid first-run and default-browser prompts; keep the normal browser profile.
start "" "%BROWSER%" --no-first-run --no-default-browser-check --disable-background-mode --new-window "%INDEX%"
:check_direct_launch
if errorlevel 1 goto :direct_launch_failed
call :confirm_browser_window
if not errorlevel 1 exit /b 0

:direct_launch_failed
echo UYARI: Tarayici baslatma hatasi veya DTS penceresi dogrulanamadi.

:try_default_html

rem Windows HTML handler is a fallback; never an early-success shortcut.
echo Yedek acilis: HTML dosya iliskilendirmesi deneniyor...
start "" "%INDEX%"
if not errorlevel 1 (
    call :confirm_browser_window
    if not errorlevel 1 exit /b 0
  )

rem 1. fallback: Windows'un URL protokol isleyicisi ile ayni file:/// hedefi.
echo Yedek acilis: Windows URL protokolu deneniyor...
rundll32.exe url.dll,FileProtocolHandler "%FILEURL%" >nul 2>&1
if not errorlevel 1 (
    call :confirm_browser_window
    if not errorlevel 1 exit /b 0
  )

rem 2. fallback: PowerShell ile dogrudan dist/index.html dosyasini ac.
echo Yedek acilis: PowerShell ile HTML dosyasi deneniyor...
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command ^
  "$p=[IO.Path]::GetFullPath($env:INDEX); Start-Process -FilePath $p"
if not errorlevel 1 (
    call :confirm_browser_window
    if not errorlevel 1 exit /b 0
  )

rem 3. fallback: varsayilan HTML uygulamasina dogrudan dist/index.html devri.
echo Yedek acilis: son HTML denemesi...
start "" "%INDEX%"
if not errorlevel 1 (
    call :confirm_browser_window
    if not errorlevel 1 exit /b 0
  )

goto :launch_error

:stale_package
echo.
echo HATA: Dashboard veya gerekli uygulama dosyalari eksik ya da uyumsuz.
echo dist\index.html ve dist klasorundeki baslangic dosyalarini kontrol edin.
echo Lutfen ZIP arsivini yeni ve bos bir klasore Tumunu ayikla secenegiyle cikarin.
echo.
pause
exit /b 3

:launch_error
echo.
echo HATA: Uygulama otomatik olarak acilamadi.
echo.
echo Denenen hedef:
echo   "%FILEURL%"
echo.
echo Microsoft Edge, Google Chrome veya Firefox kurulu oldugundan emin olun.
echo Ardindan dist\index.html dosyasini dogrudan acin.
echo.
echo Bu pencere hata gorulebilsin diye acik tutuluyor.
echo.
echo.
echo Acilis tanisi: tarayici penceresi dogrulanamadi; dist\index.html dosyasini Edge ile acin.
pause
exit /b 7

rem The Windows START exit code proves command dispatch, not an opened browser.
rem Verify the DTS window title before declaring success. Do not count this CMD
rem window; it shares the "Devre Tasarim" prefix with the actual page.
:confirm_browser_window
timeout /t 3 /nobreak >nul 2>&1
powershell.exe -NoProfile -Command "$w=Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -match '^(msedge|chrome|firefox|brave|opera|iexplore)$' -and $_.MainWindowTitle -like '*Devre Tasar*' }; if(@($w).Count -gt 0){exit 0}else{exit 1}" >nul 2>&1
exit /b %ERRORLEVEL%

