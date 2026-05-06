# Comprehensive fix for booking.js - replace all corrupted character sequences
# with proper emojis and symbols

$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

Write-Host "Original length: $($content.Length) chars"

# Use regex to replace the repeating garbage patterns
# Pattern 1: Long runs of garbage in comments (section separators)
# These look like: ?f<various garbage chars repeated many times>?
# They should be replaced with clean ═══ separators

# The pattern for the "dotted" separator (originally bullet •••)
# appears as: ?f??,?<repeating garbage>
# Let's use regex to match and clean

# First, let's identify exact patterns by looking at the unicode codepoints
$chars = $content.ToCharArray()
$unique = $chars | Select-Object -Unique | Where-Object { [int]$_ -gt 127 } | ForEach-Object { "U+{0:X4} '{1}'" -f [int]$_, $_ }
Write-Host "Non-ASCII chars in file:"
$unique | Select-Object -First 30 | ForEach-Object { Write-Host $_ }
