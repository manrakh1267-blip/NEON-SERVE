# Direct string replacement of known mojibake patterns in booking.js
# The file has corrupted Unicode sequences that need to be replaced with proper emojis

$path = 'c:\NEON SERVE\booking.js'

# Read the file as-is (raw UTF-8)
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

Write-Host "Original length: $($content.Length) chars"
Write-Host "Sample (line 5 area): $($content.Substring(85, 60))"

# We need to build the replacement table
# These are the literal strings that appear in the corrupted file
# and what they should be replaced with

$replacements = @{
    # em-dash (—) patterns  
    '?f?}??' = [char]0x2014    # — em dash
    
    # bullet separator patterns for section headers
    # The long runs of corrupted chars in comments should become clean ═══ or •••
}

# Let's first just read what's actually in the file at line 11 area
# by splitting on newlines
$lines = $content -split "`r`n"
Write-Host ""
Write-Host "Line 5: $($lines[4])"
Write-Host "Line 11: $($lines[10])"
Write-Host "Line 31: $($lines[30])"
Write-Host "Line 211: $($lines[210])"
Write-Host "Line 312: $($lines[311])"
