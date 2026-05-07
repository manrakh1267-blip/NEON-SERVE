import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    sm = f.read().decode('utf-8', errors='replace').replace('\r\r\n','\n').replace('\r\n','\n')

print(f'Total lines: {sm.count(chr(10))+1}')

# The problem: the fix script replaced "}strict';" with "}\n'use strict';"
# but the file already had 'use strict' at top, AND the }strict merged the 
# closing brace of the if-block with the next copy of the file.
# 
# Current structure around line 1659:
#   1659:   }
#   1660: 'use strict';         <-- this is where the SECOND file starts
#   1661: /* NEONSERVE ... */
#
# We need to: remove everything from line 1660 to the NEXT occurrence of
# the 'use strict' at TOP, keeping only the part after '})();' at the end.

# Find the corruption point
bad = "\n    }\n'use strict';\n/* ============================================================\n   NEONSERVE — SERVICEMAN DASHBOARD JS"
idx = sm.find(bad)
if idx > -1:
    print(f'Found corruption at char {idx}')
    # Replace: keep only the closing }  and remove everything until end of duplicated file
    # The duplicated file ends with  })();  at the very end
    # But we want the REAL end from the first copy
    # 
    # Strategy: the closing "}" at idx belongs to the if-block (line 1659)
    # Then everything after that (up to the real end) is the duplicated second copy
    # The real end of the first copy is BEFORE this bad marker
    
    # The }  belongs here, then the next line should continue with the sendMsg function
    # Let's look at what follows the bad section to find where the real code resumes
    after_dup = sm[idx + len(bad):]
    # The second copy ends with "})();" 
    # After that comes the real continuation
    # But we need the legitimate code that should follow the violation if-block
    # That is: "  }  // end if !isSMInB2BChat" etc.
    
    # Actually: the second copy of the file is everything from 'use strict' to end
    # The REAL remaining content of the first copy got lost in the bad replacement
    # 
    # So the original file ended at idx + 4 (closing }) and the NEW_CHECK was:
    # ...
    #       input.focus();
    #       return;
    #     }   <-- this is the if(violationType) closing brace
    # Then the original code continued. BUT the script deleted the original continuation.
    #
    # We need to find where in the duplicated file the REAL continuation starts.
    # The continuation after the violation check was:
    #   } // end if(!isSMInB2BChat)
    #   ... rest of sendMsg function
    
    # Search for the duplicate's isSMInB2BChat section
    dup_start = sm.find("'use strict';\n/* ============================================================\n   NEONSERVE — SERVICEMAN DASHBOARD JS", idx + 5)
    print(f'Duplicate file starts at: {dup_start}')
    
    if dup_start > -1:
        # Keep everything up to and including the closing } of violationType if
        kept = sm[:idx + 6]  # includes "    }\n"
        print(f'Kept {len(kept)} chars')
        
        # Now find in the duplicate the part where sendMsg continues after the violation block
        # We need to find the right "}" that closes isSMInB2BChat check then continues
        dup_content = sm[dup_start:]
        # In the duplicate, find checkMessageViolation block
        dup_check_idx = dup_content.find('const violationType = checkMessageViolation(text)')
        if dup_check_idx > -1:
            # Find the closing } of the if(violationType) block in the duplicate
            # then find the continuation: "}" for isSMInB2BChat and rest of sendMsg
            dup_viol_end = dup_content.find('\n    }\n', dup_check_idx)
            if dup_viol_end > -1:
                dup_viol_end += 6  # include the "}\n"
                # Now find end of if(!isSMInB2BChat) block
                dup_b2b_end = dup_content.find('\n  }\n', dup_viol_end)
                if dup_b2b_end > -1:
                    dup_b2b_end += 5
                    rest = dup_content[dup_b2b_end:]
                    print(f'Resuming from dup at offset {dup_b2b_end}, first 100 chars: {repr(rest[:100])}')
                    sm = kept + '  }\n' + rest
                    print('Fixed! New line count:', sm.count(chr(10))+1)
                else:
                    print('Could not find b2b end in dup')
            else:
                print('Could not find viol end in dup')
        else:
            print('Could not find checkMessageViolation in dup')
    else:
        print('Could not find second use strict')
else:
    print('Corruption marker NOT found')
    # Check if } is on line 1659 properly
    lines = sm.splitlines()
    for i in range(1658, 1665):
        print(f'{i+1}: {repr(lines[i][:80])}')

with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
    f.write(sm.encode('utf-8'))
print('Saved.')
