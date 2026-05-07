"""
Fix serviceman.js chat safety engine:
1. Close logChatViolationSM properly
2. Rewrite sendMsg with correct local-only warning (no DB save for warnings)
3. Fix customer dashboard same way
"""

# ── Fix serviceman.js ──────────────────────────────────────────────────────
with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    sm = f.read().decode('utf-8', errors='replace')

# The broken logChatViolationSM catch block (has orphaned input.focus/return inside catch)
old_sm = (
    "  } catch(e) {\n"
    "    console.warn('[NeonServe] Chat violation log failed:', e.message);\n"
    "\n"
    "      input.focus();\n"
    "      return;\n"
    "    }\n"
    "  }\n"
    "\n"
    "  btn.disabled = true;"
)

new_sm = (
    "  } catch(e) {\n"
    "    console.error('[NeonServe] Chat violation log failed:', e.message);\n"
    "  }\n"
    "}\n"
    "\n"
    "async function sendMsg() {\n"
    "  const input = document.getElementById('chat-input');\n"
    "  const text = input.value.trim();\n"
    "  if (!activeOrder || (!text && pendingPhotos.length === 0)) return;\n"
    "  if (activeOrder.status === 'completed' || activeOrder.status === 'cancelled') return;\n"
    "\n"
    "  const btn = document.getElementById('chat-send-btn');\n"
    "\n"
    "  // Safety check: block in regular customer chats only (not PG/Hostel)\n"
    "  if (text && !isSMInB2BChat()) {\n"
    "    const hasPhone   = PHONE_REGEX_SM.test(text);\n"
    "    const hasKeyword = CHAT_FORBIDDEN_KEYWORDS_SM.some(kw => kw.test(text));\n"
    "\n"
    "    if (hasPhone || hasKeyword) {\n"
    "      input.value = '';\n"
    "      showToast(\n"
    "        hasPhone\n"
    "          ? '\U0001f6ab Phone numbers cannot be shared in chat. Violation reported.'\n"
    "          : '\u26a0\ufe0f Message blocked \u2014 contact exchange not allowed in app chat.',\n"
    "        'error'\n"
    "      );\n"
    "\n"
    "      // Log to admin panel (Supabase chat_violations)\n"
    "      logChatViolationSM({\n"
    "        smId:          SM_USER?.id || 'unknown',\n"
    "        smName:        SM.name || 'Unknown SM',\n"
    "        orderId:       activeOrder.orderId,\n"
    "        messageText:   text,\n"
    "        violationType: hasPhone ? 'phone_number' : 'forbidden_keyword',\n"
    "      });\n"
    "\n"
    "      // Show warning ONLY locally to the violating SM (NOT saved to DB)\n"
    "      const warningText = hasPhone\n"
    "        ? '\U0001f6a8 [NeonServe Warning] Your message was blocked. Sharing phone numbers is strictly prohibited and may result in a permanent ban.'\n"
    "        : '\u26a0\ufe0f [NeonServe Warning] Your message was blocked. Contact-exchange keywords are not allowed in app chat.';\n"
    "      appendMessage(\n"
    "        { senderid:'system', senderrole:'system', text: warningText, createdat: new Date().toISOString(), photos:[] },\n"
    "        activeOrder.initials\n"
    "      );\n"
    "\n"
    "      input.focus();\n"
    "      return;\n"
    "    }\n"
    "  }\n"
    "\n"
    "  btn.disabled = true;"
)

# Try both CRLF-CRLF and LF variants
old_sm_crlf = old_sm.replace('\n', '\r\r\n')
new_sm_crlf = new_sm.replace('\n', '\r\r\n')

if old_sm_crlf in sm:
    sm = sm.replace(old_sm_crlf, new_sm_crlf, 1)
    print('SM: fixed with CRLF-CRLF')
elif old_sm.replace('\n', '\r\n') in sm:
    sm = sm.replace(old_sm.replace('\n', '\r\n'), new_sm.replace('\n', '\r\n'), 1)
    print('SM: fixed with CRLF')
elif old_sm in sm:
    sm = sm.replace(old_sm, new_sm, 1)
    print('SM: fixed with LF')
else:
    print('SM: pattern NOT FOUND - checking what is there...')
    idx = sm.find('Chat violation log failed')
    if idx > -1:
        print(repr(sm[idx-10:idx+300]))

with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
    f.write(sm.encode('utf-8'))


# ── Fix dashboard.js ────────────────────────────────────────────────────────
with open('c:/NEON SERVE/dashboard.js', 'rb') as f:
    ds = f.read().decode('utf-8', errors='replace')

# Find and fix customer custSendMsg warning - replace NSStore.sendMessage system call with local-only
old_cust_warn = (
    "      // Auto-admin notice message\n"
    "      const warningText = hasPhone\n"
    "        ? '\U0001f6a8 [Admin Notice] You attempted to share a phone number. If you arrange an offline deal outside the app, NeonServe does NOT guarantee any service completion or refund. All transactions must go through the platform for your protection.'\n"
    "        : '\u26a0\ufe0f [Admin Notice] A contact-related message was blocked. Arranging offline deals removes your safety net \u2014 please use the in-app chat only.';\n"
    "      try {\n"
    "        await NSStore.sendMessage({ orderId: custActiveOrder.orderId, senderId: 'system', senderRole: 'system', text: warningText, photos: [] });\n"
    "        const msgsEl = document.getElementById('cust-chat-messages');\n"
    "        const u2 = NSStore.getCurrentCustomer();\n"
    "        msgsEl.insertAdjacentHTML('beforeend', custBuildRow({ senderid:'system', senderrole:'system', text: warningText, createdat: new Date().toISOString(), photos:[] }, u2?.id));\n"
    "        msgsEl.scrollTop = msgsEl.scrollHeight;\n"
    "      } catch(e2) {}"
)

new_cust_warn = (
    "      // Show warning ONLY locally to the customer (NOT saved to DB - SM won't see it)\n"
    "      const warningText = hasPhone\n"
    "        ? '\U0001f6a8 [Admin Notice] Your message was blocked. If you arrange an offline deal, NeonServe does NOT guarantee any service completion or refund. All transactions must go through the platform.'\n"
    "        : '\u26a0\ufe0f [Admin Notice] Your message was blocked. Contact exchange is not allowed. Offline deals remove your protection.';\n"
    "      const msgsEl = document.getElementById('cust-chat-messages');\n"
    "      const u2 = NSStore.getCurrentCustomer();\n"
    "      msgsEl.insertAdjacentHTML('beforeend', custBuildRow({ senderid:'system', senderrole:'system', text: warningText, createdat: new Date().toISOString(), photos:[] }, u2?.id));\n"
    "      msgsEl.scrollTop = msgsEl.scrollHeight;"
)

for old_w, new_w in [(old_cust_warn.replace('\n','\r\r\n'), new_cust_warn.replace('\n','\r\r\n')),
                     (old_cust_warn.replace('\n','\r\n'),   new_cust_warn.replace('\n','\r\n')),
                     (old_cust_warn,                        new_cust_warn)]:
    if old_w in ds:
        ds = ds.replace(old_w, new_w, 1)
        print('Dashboard: fixed customer warning')
        break
else:
    print('Dashboard: customer warning pattern not found')
    idx = ds.find('Auto-admin notice')
    if idx > -1:
        print(repr(ds[idx:idx+500]))

with open('c:/NEON SERVE/dashboard.js', 'wb') as f:
    f.write(ds.encode('utf-8'))

print('All done.')
