$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# The garbage matcher
$garbage = '[\x80-\xFF\u0080-\uFFFD?]+'

function Replace-B64 {
    param ($PatternBase64, $ReplacementBase64)
    $pattern = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($PatternBase64))
    $replacement = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($ReplacementBase64))
    $global:content = [System.Text.RegularExpressions.Regex]::Replace($global:content, $pattern, $replacement)
}

function Replace-Regex {
    param ($Pattern, $ReplacementBase64)
    $replacement = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($ReplacementBase64))
    $global:content = [System.Text.RegularExpressions.Regex]::Replace($global:content, $Pattern, $replacement)
}

# Fix previous messes (═ 50, etc)
Replace-Regex '═ 50' ''

# 1. Section headers inside comments
Replace-Regex ('(?m)^[ \t]*/\*[ \t]*(' + $garbage + ')[ \t]*$') 'Lyog4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQQyAqLw=='
Replace-Regex ('(/\* )(' + $garbage + ')') 'JDEg4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ'
Replace-Regex ('(' + $garbage + ')( \*/)') '4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQICQy'
Replace-Regex ('(?m)^([ \t]*)(' + $garbage + ')([ \t]*)$') 'JDEg4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQICQz'

# 2. Em dash in comments
Replace-Regex ('STEP 1 ' + $garbage + ' BOOKING TYPE') 'U1RFUCAxIOKAlCBCT09LSU5HIFRZUEU='
Replace-Regex ('STEP 4 ' + $garbage + ' DATE') 'U1RFUCA0IOKAlCBEQVRF'
Replace-Regex ('STEP 5 ' + $garbage + ' YOUR DETAILS') 'U1RFUCA1IOKAlCBZT1VSIERFVEFJTFM='
Replace-Regex ('STEP 6 ' + $garbage + ' SUMMARY') 'U1RFUCA2IOKAlCBTVU1NQVJZ'
Replace-Regex ('NEONSERVE ' + $garbage + ' BOOKING PAGE') 'TkVPTlNFUlZFIOKAlCBCT09LSU5HIFBBR0U='
Replace-Regex ('SERVICEMEN DB ' + $garbage + ' live from NSStore') 'U0VSVklDRU1FTiBEQiDigJQgbGl2ZSBmcm9tIE5TU3RvcmU='
Replace-Regex ('No serviceman/pincode selected yet ' + $garbage + ' show all') 'Tm8gc2VydmljZW1hbi9waW5jb2RlIHNlbGVjdGVkIHlldCDigJQgc2hvdyBhbGw='
Replace-Regex ('No matching serviceman right now ' + $garbage + ' still bookable') 'Tm8gbWF0Y2hpbmcgc2VydmljZW1hbiByaWdodCBub3cg4oCUIHN0aWxsIGJvb2thYmxl'

# 3. BTYPE_META object
Replace-Regex ("icon:'" + $garbage + "',\s*label:'Standard Service'") 'aWNvbjon8J+UuScsIGxhYmVsOidTdGFuZGFyZCBTZXJ2aWNlJw=='
Replace-Regex ("icon:'" + $garbage + "',\s*label:'Preferred Serviceman'") 'aWNvbjon4q2QJywgbGFiZWw6J1ByZWZlcnJlZCBTZXJ2aWNlbWFuJw=='
Replace-Regex ("icon:'" + $garbage + "',\s*label:'Instant Service") 'aWNvbjon4pqhJywgbGFiZWw6J0luc3RhbnQgU2VydmljZQ=='

# 4. msg strings with em dash
Replace-Regex ("Smart auto-assignment " + $garbage + " best matching pro will be allocated") 'U21hcnQgYXV0by1hc3NpZ25tZW50IOKAlCBiZXN0IG1hdGNoaW5nIHBybyB3aWxsIGJlIGFsbG9jYXRlZA=='
Replace-Regex ("Request broadcast to ALL matching servicemen " + $garbage + " first available wins") 'UmVxdWVzdCBicm9hZGNhc3QgdG8gQUxMIG1hdGNoaW5nIHNlcnZpY2VtZW4g4oCUIGZpcnN0IGF2YWlsYWJsZSB3aW5z'

# 5. Broadcasting text in startAssignment
Replace-Regex ("'" + $garbage + " Broadcasting to all matching pros" + $garbage + "'") 'J+KaoSBCcm9hZGNhc3RpbmcgdG8gYWxsIG1hdGNoaW5nIHByb3PigKYn'
Replace-Regex ("'Finding your best match" + $garbage + "'") 'J0ZpbmRpbmcgeW91ciBiZXN0IG1hdGNo4oCmJw=='
Replace-Regex ("'Connecting you with your preferred pro" + $garbage + "'") 'J0Nvbm5lY3RpbmcgeW91IHdpdGggeW91ciBwcmVmZXJyZWQgcHJv4oCmJw=='
Replace-Regex ("'First Available Responding" + $garbage + "'") 'J0ZpcnN0IEF2YWlsYWJsZSBSZXNwb25kaW5n4oCmJw=='

# 6. assign-service-icon default
Replace-Regex ("icon \|\| '" + $garbage + "'") 'aWNvbiB8fCAn8J+UpSc='

# 7. typeLabel strings
Replace-Regex ("'" + $garbage + " Instant'") 'J+KaoSBJbnN0YW50Jw=='
Replace-Regex ("'" + $garbage + " Preferred'") 'J+KtkCBQcmVmZXJyZWQn'
Replace-Regex ("'" + $garbage + " Standard'") 'J/CflLkgU3RhbmRhcmQn'

# 8. pref-sm-result
Replace-Regex ("'" + $garbage + "\s*<strong>\`\$\{match\.name\}") 'J+KclCA8c3Ryb25nPmAke21hdGNoLm5hbWV9'
Replace-Regex ("'" + $garbage + " No serviceman found") 'J+KcuCBObyBzZXJ2aWNlbWFuIGZvdW5k'

# 9. star in preferred pro badge
Replace-Regex ("``" + $garbage + " Preferred Pro``") 'YOKtkCBQcmVmZXJyZWQgUHJvYA=='
Replace-Regex ("``" + $garbage + " Transferred Pro``") 'YPCflIQgVHJhbnNmZXJyZWQgUHJvYA=='

# 10. icon field in createBooking
Replace-Regex ("icon:\s*svc\?\.icon\s*\|\|\s*'" + $garbage + "'") 'aWNvbjogICAgICAgICAgc3ZjPy5pY29uICAgfHwgJ/CfjqAn'

# 11. star in preferred pro summary row
Replace-Regex ("``" + $garbage + " \$\{CS\.prefSmObj\.name\}") 'YOKtkCAke0NTLnByZWZTbU9iai5uYW1lfQ=='

# 12. Losing Customers notification
Replace-Regex ("``" + $garbage + " Losing Customers!") 'YPCfmKggTG9zaW5nIEN1c3RvbWVycyE='

# 13. Instant broadcast text
Replace-Regex ("``" + $garbage + " Your service has been broadcast") 'YOKaoSBZb3VyIHNlcnZpY2UgaGFzIGJlZW4gYnJvYWRjYXN0'

# 14. rating notification
Replace-Regex ("``" + $garbage + " A new \$\{svc") 'YOKaoe+4j/CflJQgQSBuZXcgJHtzdmM='

# 15. Authenticating... and Creating Account...
Replace-Regex ("'Authenticating" + $garbage + "'") 'J0F1dGhlbnRpY2F0aW5n4oCmJw=='
Replace-Regex ("'Creating Account" + $garbage + "'") 'J0NyZWF0aW5nIEFjY291bnTigKYn'

# 16. Allocating... in jobs array
Replace-Regex ("'Allocating" + $garbage + "'") 'J0FsbG9jYXRpbmfigKYn'

# 17. Popup summary address
Replace-Regex ("\$\{CS\.state\} " + $garbage + " \$\{CS\.pincode\}") 'JHtDUy5zdGF0ZX0g4oCUICR7Q1MucGluY29kZX0='

# 18. MODE-SPECIFIC MATCHING LOGIC comment
Replace-Regex ("/\* " + $garbage + " MODE-SPECIFIC MATCHING LOGIC " + $garbage + " \*/") 'Lyog4pWQ4pWQIE1PREUtU1BFQ0lGSUMgTUFUQ0hJTkcgTE9HSUMg4pWQ4pWQICov'

# 19. Build set of slots comment
Replace-Regex ("// " + $garbage + " Build set of slots covered by matching servicemen " + $garbage) 'Ly8g4pSA4pSAIEJ1aWxkIHNldCBvZiBzbG90cyBjb3ZlcmVkIGJ5IG1hdGNoaW5nIHNlcnZpY2VtZW4g4pSA4pSA'

# 20. SMART STANDARD ASSIGNMENT ENGINE comment
Replace-Regex ("// " + $garbage + " SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) " + $garbage) 'Ly8g4pSA4pSAIFNNQVJUIFNUQU5EQVJEIEFTU0lHTk1FTlQgRU5HSU5FICg1LXRpZXIpIOKUgOKUgA=='

# 21. Various inline comments
Replace-Regex (" " + $garbage + " cannot assign'") 'IOKAlCBjYW5ub3QgYXNzaWduJw=='
Replace-Regex ("Panel full " + $garbage + " already has") 'UGFuZWwgZnVsbCDigJQgYWxyZWFkeSBoYXM='
Replace-Regex ("// Log silently " + $garbage + " booking UI") 'Ly8gTG9nIHNpbGVudGx5IOKAlCBib29raW5nIFVJ'
Replace-Regex ("/\* Populate confirmation card " + $garbage + " hide SM identity until they accept \*/") 'LyogUG9wdWxhdGUgY29uZmlybWF0aW9uIGNhcmQg4oCUIGhpZGUgU00gaWRlbnRpdHkgdW50aWwgdGhleSBhY2NlcHQgKi8='
Replace-Regex ("/\* Booking ID " + $garbage + " generate and show \*/") 'LyogQm9va2luZyBJRCDigJQgZ2VuZXJhdGUgYW5kIHNob3cgKi8='
Replace-Regex ("// Only apply 'today' glow when NOT also selected " + $garbage + " prevents double highlight") 'Ly8gT25seSBhcHBseSAndG9kYXknIGdsb3cgd2hlbiBOT1QgYWxzbyBzZWxlY3RlZCDigJQgcHJldmVudHMgZG91YmxlIGhpZ2hsaWdodA=='
Replace-Regex ("// No longer used " + $garbage + " India Post API") 'Ly8gTm8gbG9uZ2VyIHVzZWQg4oCUIEluZGlhIFBvc3QgQVBJ'
Replace-Regex ("STEP 1: Base pool " + $garbage + " spec \+ pincode \+ timeslot match") 'U1RFUCAxOiBCYXNlIHBvb2wg4oCUIHNwZWMgKyBwaW5jb2RlICsgdGltZXNsb3QgbWF0Y2g='

# 22. HTML non-breaking space middle dot
Replace-Regex ("&nbsp;" + $garbage + "&nbsp;") 'Jm5ic3A7wrcmbmJzcDs='

# 23. date string
Replace-Regex ("Apr \$\{CS\.date\}, 2026 " + $garbage + " \$\{CS\.timeSlot\}") 'QXByICR7Q1MuZGF0ZX0sIDIwMjYgwrcgJHtDUy50aW1lU2xvdH0='

# 24. authCard emoji
Replace-Regex ('<div style="font-size:2rem;margin-bottom:12px;">' + $garbage + '</div>') 'PGRpdiBzdHlsZT0iZm9udC1zaXplOjJyZW07bWFyZ2luLWJvdHRvbToxMnB4OyI+8J+RizwvZGl2Pg=='

# 25. Confirm & Broadcast instant button
Replace-Regex ("'" + $garbage + " Confirm &amp; Broadcast") 'J+KaoSBDb25maXJtICZhbXA7IEJyb2FkY2FzdA=='

# 26. Custom price emoji and other issue emoji
Replace-Regex ("\\\\u270f\\\\ufe0f Other Issue") '4pyP77iPIE90aGVyIElzc3Vl'
Replace-Regex ("'" + $garbage + "\s+No serviceman is available in pincode") 'J+KaoO+4jyBObyBzZXJ2aWNlbWFuIGlzIGF2YWlsYWJsZSBpbiBwaW5jb2Rl'
Replace-Regex ("'" + $garbage + "\s+Could not fetch area\. Fill manually\.") 'J+KaoO+4jyBDb3VsZCBub3QgZmV0Y2ggYXJlYS4gRmlsbCBtYW51YWxseS4='

# 27. Replace the remaining generic corrupted comments with spaces to clean them up
# We should be careful to only do this in single-line comments or something safe
Replace-Regex ("// " + $garbage + " ") 'Ly8g'

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText($path, $content, $utf8Bom)
Write-Host "Replaced all mojibake successfully."
