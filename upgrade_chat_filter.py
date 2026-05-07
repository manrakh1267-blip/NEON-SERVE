import sys
sys.stdout.reconfigure(encoding='utf-8')

NEW_FILTER = (
"// =================================================================\n"
"// NEONSERVE CHAT SAFETY ENGINE v2 — Comprehensive Contact Filter\n"
"// =================================================================\n"
"\n"
"// 1. Phone — all Indian mobile formats with spaces/dashes/dots\n"
"const PHONE_REGEX_SM = /(?<!\\d)(\\+91[\\s\\-.]?|91[\\s\\-.]?|0)?[6-9]\\d[\\s\\-.]?\\d{2}[\\s\\-.]?\\d{2}[\\s\\-.]?\\d{2}[\\s\\-.]?\\d{2}(?!\\d)/;\n"
"\n"
"// 2. Email — plain and obfuscated (user at gmail dot com)\n"
"const EMAIL_REGEX_SM = /[a-zA-Z0-9._%+\\-]+\\s*(@|\\[at\\]|\\(at\\)|\\bat\\b)\\s*[a-zA-Z0-9.\\-]+\\s*(\\.|\\bdot\\b)\\s*[a-zA-Z]{2,}/i;\n"
"\n"
"// 3. UPI IDs — user@paytm, user@phonepe, user@gpay etc.\n"
"const UPI_REGEX_SM = /[a-zA-Z0-9.\\-_+]+@(paytm|upi|phonepe|gpay|ybl|ibl|oksbi|okicici|okhdfcbank|pytm|apl|okaxis|freecharge|airtel|jio|sbi|icici|hdfc|kotak|np|rbl)/i;\n"
"\n"
"// 4. External URLs — wa.me, t.me, bit.ly, any http link\n"
"const URL_REGEX_SM = /(?:https?:\\/\\/|www\\.)\\w[\\w\\-.]+\\.[a-z]{2,}|(?:wa\\.me|t\\.me|fb\\.com|ig\\.me|bit\\.ly|tinyurl\\.com|goo\\.gl)[\\s\\/]/i;\n"
"\n"
"// 5. Social handles — @username pattern\n"
"const SOCIAL_HANDLE_REGEX_SM = /(?<![a-zA-Z])@[a-zA-Z][a-zA-Z0-9._]{2,}/;\n"
"\n"
"// 6. Forbidden keywords — all natural language bypass attempts\n"
"const CHAT_FORBIDDEN_KEYWORDS_SM = [\n"
"  // Phone/contact requests\n"
"  /\\bcall me\\b/i, /\\bphone\\s*(number|no|num|#)\\b/i,\n"
"  /\\bmobile\\s*(number|no|num)\\b/i, /\\bmy\\s*(number|num|no|contact|mobile|phone)\\b/i,\n"
"  /\\bcontact\\s*(me|number|no|detail)\\b/i,\n"
"  /\\b(give|send|share)\\s*(me\\s+)?your\\s*(number|no|contact|mobile)\\b/i,\n"
"  // WhatsApp\n"
"  /\\bwhatsapp\\s*(no|number|num|id|link|me|pe|par|karo)\\b/i,\n"
"  /\\bwatsapp\\b/i, /\\bwtsapp\\b/i, /\\bwsp\\b/i, /\\bwa\\.me\\b/i,\n"
"  // Telegram / Signal\n"
"  /\\btelegram\\s*(id|username|handle|pe|me)\\b/i, /\\bt\\.me\\/\\w/i,\n"
"  /\\bsignal\\s*(app|me|number|id)\\b/i,\n"
"  // Instagram / Facebook\n"
"  /\\binstagram\\s*(id|handle|pe|link|me|username)\\b/i,\n"
"  /\\b(insta|ig)\\s*(id|handle|pe|username|me|link)\\b/i,\n"
"  /\\bfacebook\\s*(id|me|pe|link|profile)\\b/i, /\\bfb\\.me\\b/i,\n"
"  // Email requests\n"
"  /\\b(gmail|yahoo|hotmail|outlook)\\s*(id|address|de|send|share|dena)\\b/i,\n"
"  /\\bemail\\s*(me|karo|kar|de|id|address|bhejo)\\b/i,\n"
"  /\\bmy\\s*(gmail|yahoo|email|mail|id)\\b/i,\n"
"  /\\bsend\\s*(on|to)\\s*(gmail|yahoo|email|mail|whatsapp)\\b/i,\n"
"  // Off-platform deals\n"
"  /\\bdirect\\s*(deal|payment|pay|contact|book)\\b/i,\n"
"  /\\boff\\s*(platform|app|line)\\b/i,\n"
"  /\\boutside\\s*(app|platform|neonserve|the\\s*app)\\b/i,\n"
"  /\\bcash\\s*(deal|payment|direct)\\b/i,\n"
"  /\\bbahar\\s*(se|pay|deal|contact|karo)\\b/i,\n"
"  /\\b(seedha|sidha|direct)\\s*(deal|pay|le|lo)\\b/i,\n"
"  // Reach/ping me\n"
"  /\\b(reach|ping|text|hmu)\\s*me\\b/i, /\\bdm\\s*me\\b/i,\n"
"  /\\bpersonal\\s*(chat|message|contact)\\b/i,\n"
"  /\\bmessage\\s*me\\s*(outside|directly)\\b/i,\n"
"];\n"
"\n"
"// Master check — returns violation type or null\n"
"function checkMessageViolation(text) {\n"
"  if (!text) return null;\n"
"  if (PHONE_REGEX_SM.test(text))                               return 'phone_number';\n"
"  if (EMAIL_REGEX_SM.test(text))                               return 'email_address';\n"
"  if (UPI_REGEX_SM.test(text))                                 return 'upi_id';\n"
"  if (URL_REGEX_SM.test(text))                                 return 'external_link';\n"
"  if (SOCIAL_HANDLE_REGEX_SM.test(text))                       return 'social_handle';\n"
"  if (CHAT_FORBIDDEN_KEYWORDS_SM.some(kw => kw.test(text)))   return 'forbidden_keyword';\n"
"  return null;\n"
"}\n"
)

NEW_CHECK = (
"    const violationType = checkMessageViolation(text);\n"
"\n"
"    if (violationType) {\n"
"      input.value = '';\n"
"      const msgs = {\n"
"        phone_number:     '\U0001f6ab Phone number blocked. This violation has been logged.',\n"
"        email_address:    '\U0001f6ab Email address blocked. Share no personal info in chat.',\n"
"        upi_id:           '\U0001f6ab UPI/Payment ID blocked. All payments go through platform.',\n"
"        external_link:    '\U0001f6ab External link blocked. No off-platform communication.',\n"
"        social_handle:    '\U0001f6ab Social media handle blocked. Violation has been logged.',\n"
"        forbidden_keyword:'\u26a0\ufe0f Message blocked — contact exchange is not allowed in chat.',\n"
"      };\n"
"      showToast(msgs[violationType] || '\U0001f6ab Message blocked. Violation logged.', 'error');\n"
"\n"
"      // Log to admin panel\n"
"      logChatViolationSM({\n"
"        smId:          SM_USER?.id || 'unknown',\n"
"        smName:        SM.name || 'Unknown SM',\n"
"        orderId:       activeOrder.orderId,\n"
"        messageText:   text,\n"
"        violationType: violationType,\n"
"      });\n"
"\n"
"      // Show warning ONLY locally to violating SM (not saved to DB)\n"
"      const warnMap = {\n"
"        phone_number:    '\U0001f6a8 [NeonServe Warning] Phone number blocked. Sharing contact details may result in a permanent ban.',\n"
"        email_address:   '\U0001f6a8 [NeonServe Warning] Email address blocked. Do not share personal contact info.',\n"
"        upi_id:          '\U0001f6a8 [NeonServe Warning] UPI ID blocked. All payments must be made through the platform.',\n"
"        external_link:   '\U0001f6a8 [NeonServe Warning] External link blocked. No off-platform communication allowed.',\n"
"        social_handle:   '\U0001f6a8 [NeonServe Warning] Social media handle blocked. This violation has been reported.',\n"
"        forbidden_keyword:'\u26a0\ufe0f [NeonServe Warning] Your message was blocked. Contact exchange keywords are not allowed.',\n"
"      };\n"
"      appendMessage(\n"
"        { senderid:'system', senderrole:'system', text: warnMap[violationType] || '\U0001f6a8 Message blocked.', createdat: new Date().toISOString(), photos:[] },\n"
"        activeOrder.initials\n"
"      );\n"
"\n"
"      input.focus();\n"
"      return;\n"
"    }"
)

# ── Fix serviceman.js ──────────────────────────────────────────────────────
with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    sm = f.read().decode('utf-8', errors='replace')

# Find the old constants block by locating key markers
start_marker = 'CHAT_FORBIDDEN_KEYWORDS_SM = ['
end_marker = 'PHONE_REGEX_SM = '
si = sm.find(start_marker)
if si > -1:
    # Go back to start of line  
    si = sm.rfind('\n', 0, si) + 1
    # Find end - look for end of PHONE_REGEX line
    ei = sm.find(end_marker, si)
    ei = sm.find('\n', ei) + 1
    # Get what's there
    print('SM: Found old block at lines covering chars', si, '-', ei)
    print('Old block preview:', repr(sm[si:si+80]))
    sm = sm[:si] + NEW_FILTER + '\n' + sm[ei:]
    print('SM: Constants replaced')
else:
    print('SM: start_marker not found')

# Fix the sendMsg violation check
old_check_marker = 'const hasPhone   = PHONE_REGEX_SM.test(text)'
old_check_marker2 = 'const hasPhone = PHONE_REGEX_SM.test(text)'
ci = sm.find(old_check_marker)
if ci == -1:
    ci = sm.find(old_check_marker2)

if ci > -1:
    # Find start of this if block (go back to line start)
    block_start = sm.rfind('\n', 0, ci) + 1
    # Find end: "input.focus();\n      return;\n    }"
    end_m = 'input.focus();\n'
    ei2 = sm.find(end_m, ci)
    # find closing }
    ei2 = sm.find('\n    }', ei2) + 6
    print('SM: Found sendMsg check at', ci)
    sm = sm[:block_start] + NEW_CHECK + sm[ei2:]
    print('SM: sendMsg check replaced')
else:
    print('SM: sendMsg check NOT found - already using violationType?')
    ci2 = sm.find('const violationType = checkMessageViolation(text)')
    print('  checkMessageViolation found:', ci2 > -1)

with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
    f.write(sm.encode('utf-8'))
print('serviceman.js saved')

# ── Fix dashboard.js ───────────────────────────────────────────────────────
with open('c:/NEON SERVE/dashboard.js', 'rb') as f:
    ds = f.read().decode('utf-8', errors='replace')

NEW_CUST_FILTER = (NEW_FILTER
    .replace('PHONE_REGEX_SM', 'PHONE_REGEX_CUST')
    .replace('EMAIL_REGEX_SM', 'EMAIL_REGEX_CUST')
    .replace('UPI_REGEX_SM', 'UPI_REGEX_CUST')
    .replace('URL_REGEX_SM', 'URL_REGEX_CUST')
    .replace('SOCIAL_HANDLE_REGEX_SM', 'SOCIAL_HANDLE_REGEX_CUST')
    .replace('CHAT_FORBIDDEN_KEYWORDS_SM', 'CHAT_FORBIDDEN_KEYWORDS_CUST')
    .replace('function checkMessageViolation(', 'function checkCustMessageViolation(')
    .replace('CHAT_FORBIDDEN_KEYWORDS_SM.some', 'CHAT_FORBIDDEN_KEYWORDS_CUST.some')
)

dsi = ds.find('CHAT_FORBIDDEN_KEYWORDS_CUST = [')
if dsi > -1:
    dsi = ds.rfind('\n', 0, dsi) + 1
    dei = ds.find('PHONE_REGEX_CUST = ', dsi)
    dei = ds.find('\n', dei) + 1
    print('Dashboard: Found old CUST block')
    ds = ds[:dsi] + NEW_CUST_FILTER + '\n' + ds[dei:]
    print('Dashboard: Constants replaced')
else:
    print('Dashboard: CUST constants not found - injecting before first cust function')
    inject = ds.find('function custSend')
    if inject == -1:
        inject = ds.find('function cust')
    if inject > 0:
        ds = ds[:inject] + NEW_CUST_FILTER + '\n\n' + ds[inject:]
        print('Dashboard: Injected before cust functions')

# Fix custSendMsg check
old_dash_marker = 'const hasPhone   = PHONE_REGEX_CUST.test(text)'
old_dash_marker2 = 'const hasPhone = PHONE_REGEX_CUST.test(text)'
dci = ds.find(old_dash_marker)
if dci == -1:
    dci = ds.find(old_dash_marker2)
if dci > -1:
    block_start = ds.rfind('\n', 0, dci) + 1
    end_m = 'custInput.focus();\n'
    ei_d = ds.find(end_m, dci)
    if ei_d == -1:
        end_m = 'input.focus();\n'
        ei_d = ds.find(end_m, dci)
    ei_d = ds.find('\n    }', ei_d) + 6
    NEW_CUST_CHECK = (NEW_CHECK
        .replace('checkMessageViolation', 'checkCustMessageViolation')
        .replace('logChatViolationSM', 'logChatViolationCust')
        .replace('SM_USER?.id', 'custUser?.id')
        .replace("SM.name || 'Unknown SM'", "custUser?.firstName || 'Customer'")
        .replace('activeOrder.orderId', 'custActiveOrder?.orderId')
        .replace('SM_USER?.id', 'custUser?.id')
        .replace('activeOrder.initials', "'C'")
        .replace('appendMessage(', '// appendMessage(').replace('appendMessage', 'appendCustMessage')
    )
    ds = ds[:block_start] + NEW_CUST_CHECK + ds[ei_d:]
    print('Dashboard: custSendMsg check replaced')
else:
    print('Dashboard: custSendMsg check not found')
    ci_d = ds.find('checkCustMessageViolation')
    print('  checkCustMessageViolation already there:', ci_d > -1)

with open('c:/NEON SERVE/dashboard.js', 'wb') as f:
    f.write(ds.encode('utf-8'))
print('dashboard.js saved')
print('DONE.')
