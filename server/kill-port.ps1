# PowerShell script to kill processes using port 5000
# Usage: .\kill-port.ps1

Write-Host "`n🔍 Checking for processes on port 5000...`n" -ForegroundColor Cyan

$port = 5000
$connections = netstat -ano | findstr ":$port"

if ($connections) {
    Write-Host "Found processes using port $port:" -ForegroundColor Yellow
    $connections | ForEach-Object {
        $parts = $_ -split '\s+'
        $pid = $parts[-1]
        if ($pid -match '^\d+$') {
            $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
            if ($process) {
                Write-Host "  PID $pid : $($process.ProcessName)" -ForegroundColor White
            }
        }
    }
    
    Write-Host "`n🛑 Killing all Node processes...`n" -ForegroundColor Yellow
    Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
    
    Start-Sleep -Seconds 2
    
    $check = netstat -ano | findstr ":$port"
    if ($check) {
        Write-Host "❌ Port still in use. Trying to kill specific processes..." -ForegroundColor Red
        $connections | ForEach-Object {
            $parts = $_ -split '\s+'
            $pid = $parts[-1]
            if ($pid -match '^\d+$') {
                try {
                    Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                } catch {
                    Write-Host "  Could not kill PID $pid" -ForegroundColor Red
                }
            }
        }
    } else {
        Write-Host "✅ Port $port is now free!" -ForegroundColor Green
    }
} else {
    Write-Host "✅ Port $port is already free!" -ForegroundColor Green
}

Write-Host "`nYou can now run: npm run dev`n" -ForegroundColor Cyan

