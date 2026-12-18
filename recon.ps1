# recon.ps1 - 侦察 USB/HID 事实，定位前行者(EWEADN) 2.4G 接收器
# 用法: powershell -ExecutionPolicy Bypass -File recon.ps1
$ErrorActionPreference = 'SilentlyContinue'
$out = Join-Path $PSScriptRoot 'recon-output.txt'
Set-Content -Path $out -Value ("recon " + (Get-Date -Format o)) -Encoding UTF8
function T($m) { Write-Output $m; Add-Content -Path $out -Value ([string]$m) -Encoding UTF8 }

T "=== OS ==="
T ([System.Environment]::OSVersion.VersionString)
T ("PowerShell: " + $PSVersionTable.PSVersion.ToString())
T ("IsAdmin: " + ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator))

T ""
T "=== Python candidates ==="
foreach ($c in 'python','python3','py') {
  $p = (Get-Command $c -ErrorAction SilentlyContinue).Source
  if ($p) { T ("$c => $p"); T ("   version: " + ((& $c --version 2>&1 | Out-String).Trim())) }
  else { T "$c => not found" }
}

T ""
T "=== pip: 相关模块 ==="
T ((& python -m pip list 2>&1 | Select-String -Pattern 'hid|usb|serial|pywin|pyside' | Out-String).Trim())

T ""
T "=== PnP: HIDClass / USB / Mouse / Keyboard ==="
T ((Get-PnpDevice -PresentOnly | Where-Object { $_.Class -in 'HIDClass','USB','Mouse','Keyboard' } |
    Select-Object Class, FriendlyName, InstanceId, Status | Sort-Object Class, FriendlyName |
    Format-Table -AutoSize | Out-String -Width 320).Trim())

T ""
T "=== 实例ID包含 A8A5 的设备 ==="
$yjx = Get-PnpDevice -PresentOnly | Where-Object { $_.InstanceId -match 'A8A5' }
if ($yjx) { T (($yjx | Format-List * | Out-String -Width 320).Trim()) } else { T "<未发现 A8A5 设备>" }

T ""
T "=== 所有含 VID_ 的 PnP 设备 ==="
T ((Get-CimInstance Win32_PnPEntity | Where-Object { $_.PNPDeviceID -match 'VID_' } |
    Select-Object Name, PNPDeviceID | Sort-Object Name |
    Format-Table -AutoSize -Wrap | Out-String -Width 320).Trim())

T ""
T "=== HID 注册表集合 + 报告描述符 ==="
$base = 'HKLM:\SYSTEM\CurrentControlSet\Enum\HID'
Get-ChildItem $base | ForEach-Object {
  $vidpid = $_.PSChildName
  Get-ChildItem $_.PSPath | ForEach-Object {
    $inst = $_.PSChildName
    $dp = Join-Path $_.PSPath 'Device Parameters'
    $desc = (Get-ItemProperty -Path $dp -Name DeviceDesc).DeviceDesc
    $hw = ((Get-ItemProperty -Path $dp -Name HardwareID).HardwareID) -join ';'
    $rd = (Get-ItemProperty -Path $dp -Name ReportDescriptor).ReportDescriptor
    T ("--- $vidpid / $inst")
    T ("    DeviceDesc: $desc")
    T ("    HardwareID: $hw")
    if ($rd) { T ("    ReportDescriptor[" + $rd.Length + "]: " + (($rd | ForEach-Object { $_.ToString('X2') }) -join ' ')) }
    else { T "    ReportDescriptor: <none>" }
  }
}

T ""
T "=== 已安装程序里含 前行者/EWEADN/Mouse 的项 ==="
$keys = @('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
          'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
          'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*')
T ((Get-ItemProperty $keys | Where-Object { $_.DisplayName -match '前行者|EWEADN|Mouse|Gaming|鼠标' } |
    Select-Object DisplayName, DisplayVersion, InstallLocation |
    Format-Table -AutoSize | Out-String -Width 320).Trim())

T ""
T "=== 抓包工具可用性 (USBPcap / Wireshark) ==="
foreach ($n in 'USBPcapCMD','tshark','dumpcap','Wireshark') {
  $p = (Get-Command $n -ErrorAction SilentlyContinue).Source
  if ($p) { T "$n => $p" } else { T "$n => not found" }
}
T ("USBPcap driver service: " + ((Get-Service USBPcap -ErrorAction SilentlyContinue).Status))

T ""
T "=== 完成，报告见 recon-output.txt ==="
