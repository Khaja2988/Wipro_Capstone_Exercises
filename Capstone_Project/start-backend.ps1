param(
    [string]$DbPassword = $env:DB_PASSWORD
)

if (-not $DbPassword) {
    $sec = Read-Host "Enter your MySQL root password" -AsSecureString
    $DbPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
        [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
    )
}

$mvn = "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd"
$root = Join-Path $PSScriptRoot "Backend"

function Start-ServiceWindow($name) {
    $dir = Join-Path $root $name
    $safePw = $DbPassword.Replace("'", "''")
    $cmd = "`$env:DB_PASSWORD='$safePw'; Set-Location '$dir'; & '$mvn' spring-boot:run"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $cmd -WindowStyle Minimized | Out-Null
    Write-Host "Started $name"
}

Start-ServiceWindow "eureka-server"
Write-Host "Waiting 12s for Eureka Server..."
Start-Sleep -Seconds 12

Start-ServiceWindow "api-gateway"
foreach ($svc in "auth-service","product-service","supplier-service","warehouse-service","inventory-service","purchase-order-service","notification-service") {
    Start-ServiceWindow $svc
    Start-Sleep -Seconds 1
}

Write-Host "All 9 backend services launched! Check http://localhost:8761 once they finish booting."
