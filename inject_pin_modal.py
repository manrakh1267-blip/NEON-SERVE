modal = """
<!-- Service Completion PIN Modal -->
<div id="completion-pin-modal" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);align-items:center;justify-content:center;">
  <div style="background:linear-gradient(135deg,#0d0d1a,#12121f);border:1px solid rgba(0,245,255,0.2);border-radius:20px;padding:36px 32px;max-width:380px;width:90%;text-align:center;box-shadow:0 24px 80px rgba(0,0,0,0.6);">
    <div style="font-size:48px;margin-bottom:12px;">&#x1F512;</div>
    <h3 style="font-size:20px;font-weight:700;margin-bottom:8px;">Enter Completion Code</h3>
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:24px;line-height:1.5;">
      Ask the hostel/PG owner for the <strong style="color:var(--cyan);">4-digit PIN</strong> shown in their portal to confirm job completion.
    </p>
    <div style="display:flex;gap:10px;justify-content:center;margin-bottom:24px;">
      <input id="pin-d1" maxlength="1" type="tel" style="width:52px;height:60px;border-radius:12px;background:rgba(255,255,255,0.06);border:2px solid rgba(0,245,255,0.25);color:#fff;font-size:28px;font-weight:700;text-align:center;font-family:monospace;outline:none;" />
      <input id="pin-d2" maxlength="1" type="tel" style="width:52px;height:60px;border-radius:12px;background:rgba(255,255,255,0.06);border:2px solid rgba(0,245,255,0.25);color:#fff;font-size:28px;font-weight:700;text-align:center;font-family:monospace;outline:none;" />
      <input id="pin-d3" maxlength="1" type="tel" style="width:52px;height:60px;border-radius:12px;background:rgba(255,255,255,0.06);border:2px solid rgba(0,245,255,0.25);color:#fff;font-size:28px;font-weight:700;text-align:center;font-family:monospace;outline:none;" />
      <input id="pin-d4" maxlength="1" type="tel" style="width:52px;height:60px;border-radius:12px;background:rgba(255,255,255,0.06);border:2px solid rgba(0,245,255,0.25);color:#fff;font-size:28px;font-weight:700;text-align:center;font-family:monospace;outline:none;" />
    </div>
    <div id="pin-error-msg" style="display:none;color:#ff6b6b;font-size:13px;margin-bottom:16px;font-weight:600;">Wrong code. Ask the owner again.</div>
    <div style="display:flex;gap:12px;">
      <button id="pin-cancel-btn" style="flex:1;padding:12px;border-radius:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:var(--text-secondary);font-size:14px;cursor:pointer;font-family:inherit;">Cancel</button>
      <button id="pin-confirm-btn" style="flex:2;padding:12px;border-radius:10px;background:linear-gradient(135deg,#00ff88,#00b36b);border:none;color:#050810;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;">Confirm Complete</button>
    </div>
  </div>
</div>
"""

marker = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2">'

with open('c:/NEON SERVE/serviceman.html', 'r', encoding='utf-8') as f:
    content = f.read()

if 'completion-pin-modal' in content:
    print('Modal already exists, skipping.')
else:
    content = content.replace(marker, modal + '\r\n' + marker)
    with open('c:/NEON SERVE/serviceman.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('PIN modal injected successfully.')
