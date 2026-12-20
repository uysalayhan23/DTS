@echo off
setlocal EnableExtensions
cd /d "%~dp0"
set "DTS_SHORTCUT_TARGET=%~dp0BASLAT.bat"
set "DTS_SHORTCUT_ICON=%~dp0dist\assets\dts-shortcut.ico"

if not exist "%DTS_SHORTCUT_TARGET%" (
  echo HATA: BASLAT.bat bulunamadi. ZIP dosyasini tamamen ayiklayin.
  pause
  exit /b 2
)
if not exist "%DTS_SHORTCUT_ICON%" (
  echo HATA: DTS kisayol ikonu bulunamadi. Paket eksik olabilir.
  pause
  exit /b 3
)

rem Only an explicit user run creates or refreshes this Desktop shortcut.
rem BASLAT.bat still opens the same offline dist/index.html application.
powershell.exe -NoProfile -Command ^
  "$ErrorActionPreference='Stop'; $desktop=[Environment]::GetFolderPath('DesktopDirectory'); if(-not $desktop){throw 'Masaustu klasoru bulunamadi.'}; $shell=New-Object -ComObject WScript.Shell; $link=$shell.CreateShortcut((Join-Path $desktop 'Devre Tasarim Studyosu.lnk')); $link.TargetPath=$env:DTS_SHORTCUT_TARGET; $link.WorkingDirectory=(Split-Path -Parent $env:DTS_SHORTCUT_TARGET); $link.IconLocation=($env:DTS_SHORTCUT_ICON+',0'); $link.Description='Devre Tasarim Studyosu'; $link.Save()"
if errorlevel 1 (
  echo HATA: Masaustu kisayolu olusturulamadi. Windows PowerShell erisimini kontrol edin.
  pause
  exit /b 4
)
echo DTS masaustu kisayolu yeni ikonuyla hazir.
echo Uygulama klasorunu tasirsaniz bu dosyayi yeniden calistirin.
exit /b 0
