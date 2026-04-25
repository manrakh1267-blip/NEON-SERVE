with open('c:\\NEON SERVE\\partner-login.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Replace texts
html = html.replace('Serviceman Login', 'Service Partner Login')
html = html.replace('Log in to your NeonServe serviceman account', 'Log in to your NeonServe partner account')
html = html.replace('Serviceman Portal', 'Service Partner Portal')
html = html.replace('Ready to work?', 'Welcome, Partner')
html = html.replace('Sign in to your professional account and manage your jobs.', 'Sign in using your personalized partner key to access the web version.')
html = html.replace('id="serviceman-login-form"', 'id="partner-login-form"')
html = html.replace('New professional? <a href="#" id="sm-register-link">Join NeonServe ?</a>', 'Interested in becoming a Partner? <a href="#">Contact Us</a>')

# Replace the form body
start_idx = html.find('<!-- Step 1: Phone -->')
end_idx = html.find('<div class="divider">or</div>')

if start_idx != -1 and end_idx != -1:
    new_form = '''        <div id="step-1">
          <div class="form-group">
            <label class="form-label" for="partner-key">Personalized Key</label>
            <div class="input-wrap">
              <input class="form-input no-icon" type="password" id="partner-key" placeholder="Enter your partner key" required />
              <button type="button" class="pass-toggle" id="pass-toggle" tabindex="-1">
                <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/></svg>
              </button>
            </div>
          </div>
          <button type="submit" class="btn-login" id="partner-verify-btn">
            Verify & Sign In
          </button>
        </div>
'''
    html = html[:start_idx] + new_form + html[end_idx:]

# Replace JS logic
start_js = html.find('    emailjs.init(')
end_js = html.find('  </script>', start_js)

if start_js != -1 and end_js != -1:
    new_js = '''
    const form = document.getElementById('partner-login-form');
    const verifyBtn = document.getElementById('partner-verify-btn');
    const errMsg = document.getElementById('sm-error-msg');
    const errTxt = document.getElementById('sm-error-text');

    document.getElementById('pass-toggle')?.addEventListener('click', function() {
      const inp = document.getElementById('partner-key');
      if (inp.type === 'password') { inp.type = 'text'; this.style.color = 'var(--cyan)'; }
      else { inp.type = 'password'; this.style.color = 'var(--text-muted)'; }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errMsg.style.display = 'none';
      const key = document.getElementById('partner-key').value.trim();

      if (!key) {
        errMsg.style.display = 'flex'; errTxt.textContent = 'Please enter your personalized key.'; return;
      }

      verifyBtn.innerHTML = 'Authenticating...';
      verifyBtn.disabled = true;

      try {
        if (typeof NSStore === 'undefined') throw new Error('Store not initialized.');

        // Use the personalized key as ID. Look for a serviceman with this ID and spec 'Partner'
        const { data, error } = await NSStore.supabase.from('servicemen').select('*').eq('id', key).single();
        
        if (error || !data) {
          throw new Error('Invalid Partner Key.');
        }
        
        if (data.spec !== 'Partner') {
          throw new Error('This key does not belong to a Service Partner.');
        }

        if (data.status === 'inactive') {
          throw new Error('Partner account is inactive.');
        }

        // Login as partner (which acts like a serviceman with 15% commission)
        NSStore.setServicemanSession(data);
        window.location.replace('serviceman.html');

      } catch (err) {
        console.error('[NeonServe] Login error:', err);
        errMsg.style.display = 'flex';
        errTxt.textContent = err.message || 'Error authenticating.';
      } finally {
        verifyBtn.innerHTML = 'Verify & Sign In'; verifyBtn.disabled = false;
      }
    });
'''
    html = html[:start_js] + new_js + html[end_js:]

with open('c:\\NEON SERVE\\partner-login.html', 'w', encoding='utf-8') as f:
    f.write(html)
