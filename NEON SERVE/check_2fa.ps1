$htmlChecks = @('twofa-backdrop','twofa-pwd-field','twofa-otp-field','twofa-send-otp-btn','twofa-submit-btn','twofa-cancel-btn')
foreach ($k in $htmlChecks) {
    $r = (Select-String -Path 'c:\NEON SERVE\dashboard.html' -Pattern $k) -ne $null
    Write-Host "HTML: $k -> $r"
}
$jsChecks = @('2FA TOGGLE','twofa-backdrop','generatedOTP','goToStep2','pwd-form')
foreach ($k in $jsChecks) {
    $r = (Select-String -Path 'c:\NEON SERVE\dashboard.js' -Pattern $k) -ne $null
    Write-Host "JS: $k -> $r"
}
