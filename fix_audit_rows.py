with open('admin.js', 'r', encoding='utf-8') as f:
    content = f.read()

OLD = """    const tableRows = pool.map(s => {


      const stat = smStats[s.id] || {};


      const isPanelFull        = isStandard && (stat.stdActive || 0) >= 2;


      const isActuallyAssigned = s.id === o.smId;


      const isWinner           = winner && s.id === winner.id;




      let result, reason;


      if (isPanelFull) {


        result = 'PANEL_FULL';


        reason = `Panel full — already has ${stat.stdActive} active Standard jobs (max 2 allowed)`;


      } else if (isActuallyAssigned) {


        result = 'ASSIGNED';


        reason = isWinner


          ? (isInstant ? `Highest rated for Instant broadcast` : `Fewest completed jobs · lowest active load · best fit`)


          : `Manually assigned by admin`;


      } else if (isWinner && !isActuallyAssigned) {


        result = 'SELECTED';


        reason = `Would have been auto-assigned (least completed jobs & load)`;


      } else {


        result = 'SKIPPED';


        const wStat = winner ? smStats[winner.id] : {};


        if ((stat.completed || 0) > (wStat?.completed || 0))


          reason = `More completed jobs (${stat.completed}) vs winner's (${wStat?.completed || 0})`;


        else if ((stat.ipActive || 0) > (wStat?.ipActive || 0))


          reason = `Higher Instant/Priority load (${stat.ipActive}) vs winner's (${wStat?.ipActive || 0})`;


        else


          reason = `Lower rating ⭐${s.rating || 0} vs winner's ⭐${winner?.rating || 0}`;


      }




      const m  = RESULT_META[result];


      const hl = (isActuallyAssigned || (isWinner && !isActuallyAssigned))


        ? `background:${m.bg};`


        : '';




      return `<tr style="${hl}border-bottom:1px solid rgba(255,255,255,.05);">


        <td style="padding:10px 12px;white-space:nowrap;">


          <span style="display:inline-block;padding:2px 9px;border-radius:99px;font-size:.68rem;font-weight:700;background:${m.bg};border:1px solid ${m.brd};color:${m.col}">${m.badge}</span>


        </td>


        <td style="padding:10px 12px;">


          <div style="font-weight:700;font-size:.85rem;color:${m.col}">${s.name}</div>


          <div style="font-size:.7rem;color:var(--adm-text-muted);margin-top:1px;font-family:monospace">${s.id}</div>


        </td>


        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;">${stat.completed || 0}</td>


        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${(stat.stdActive||0)>=2?'color:#ffb300;':''}">${stat.stdActive || 0} / 2</td>


        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;">${stat.ipActive || 0}</td>


        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;">⭐ ${s.rating || 0}</td>


        <td style="padding:10px 12px;font-size:.76rem;color:var(--adm-text-secondary);max-width:200px;">${reason}</td>


      </tr>`;


    }).join('');"""

NEW = """    const tableRows = pool.map(s => {

      const stat = smStats[s.id] || {};
      const isPanelFull        = isStandard && (stat.stdActive || 0) >= 2;
      const isActuallyAssigned = s.id === o.smId;
      const isWinner           = winner && s.id === winner.id;

      let result, reason;

      if (isPanelFull) {
        result = 'PANEL_FULL';
        reason = `Panel full — already has ${stat.stdActive} active Standard jobs (max 2 allowed)`;
      } else if (isActuallyAssigned) {
        result = 'ASSIGNED';
        reason = isWinner
          ? (isInstant ? `Highest rated for Instant broadcast` : `Fewest completed jobs · lowest active load · best fit`)
          : `Manually assigned by admin`;
      } else if (isWinner && !isActuallyAssigned) {
        result = 'SELECTED';
        reason = `Would have been auto-assigned (least completed jobs & load)`;
      } else {
        result = 'SKIPPED';
        const wStat = winner ? smStats[winner.id] : {};
        if ((stat.completed || 0) > (wStat?.completed || 0))
          reason = `More completed jobs (${stat.completed}) vs winner's (${wStat?.completed || 0})`;
        else if ((stat.ipActive || 0) > (wStat?.ipActive || 0))
          reason = `Higher Instant/Priority load (${stat.ipActive}) vs winner's (${wStat?.ipActive || 0})`;
        else
          reason = `Lower rating ⭐${s.rating || 0} vs winner's ⭐${winner?.rating || 0}`;
      }

      const m  = RESULT_META[result];
      const isRejected = result === 'SKIPPED' || result === 'PANEL_FULL';

      // Row background: winner/assigned gets highlight, rejected gets red tint
      const rowBg = isActuallyAssigned || (isWinner && !isActuallyAssigned)
        ? `background:${m.bg};`
        : isRejected ? 'background:rgba(255,60,60,0.04);' : '';

      // Text decoration: red strikethrough on name for rejected rows
      const nameStyle = isRejected
        ? `font-weight:700;font-size:.85rem;color:#ff6b6b;text-decoration:line-through;text-decoration-color:rgba(255,80,80,0.7);text-decoration-thickness:2px;`
        : `font-weight:700;font-size:.85rem;color:${m.col};`;

      // Red left border for rejected
      const rowBorder = isRejected
        ? 'border-left:3px solid rgba(255,60,60,0.5);'
        : (isActuallyAssigned ? 'border-left:3px solid var(--cyan);' : 'border-left:3px solid transparent;');

      return `<tr style="${rowBg}${rowBorder}border-bottom:1px solid rgba(255,255,255,.05);">
        <td style="padding:10px 12px;white-space:nowrap;">
          <span style="display:inline-block;padding:2px 9px;border-radius:99px;font-size:.68rem;font-weight:700;background:${m.bg};border:1px solid ${m.brd};color:${m.col}">${m.badge}</span>
        </td>
        <td style="padding:10px 12px;">
          <div style="${nameStyle}">${s.name}</div>
          <div style="font-size:.7rem;color:var(--adm-text-muted);margin-top:1px;font-family:monospace">${s.id}</div>
        </td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);text-decoration:line-through;':''}">${stat.completed || 0}</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${(stat.stdActive||0)>=2?'color:#ffb300;':isRejected?'color:rgba(255,255,255,.3);':''}">${stat.stdActive || 0} / 2</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);':''}">${stat.ipActive || 0}</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);':''}">⭐ ${s.rating || 0}</td>
        <td style="padding:10px 12px;font-size:.76rem;color:${isRejected?'#ff6b6b':'var(--adm-text-secondary)'};max-width:200px;">${isRejected ? '❌ ' : ''}${reason}</td>
      </tr>`;

    }).join('');"""

# Normalize whitespace/carriage returns for matching
import re

# Try direct replacement of the old block (with \r\r\r\n style)
# Build a normalized version of the old text to find
old_norm = OLD.replace('\n', '')
old_norm = re.sub(r'\s+', ' ', old_norm).strip()

content_norm = re.sub(r'[\r\n]+', '\n', content)

if OLD.replace('\r\n', '\n').replace('\r', '\n') in content_norm:
    new_content = content_norm.replace(OLD.replace('\r\n', '\n').replace('\r', '\n'), NEW)
    with open('admin.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Replacement successful!")
else:
    # Try line-by-line search
    lines = content_norm.split('\n')
    start_idx = -1
    end_idx = -1
    for i, l in enumerate(lines):
        if 'const tableRows = pool.map' in l:
            start_idx = i
        if start_idx != -1 and "}).join('');" in l and i > start_idx + 5:
            end_idx = i
            break
    
    if start_idx != -1 and end_idx != -1:
        new_lines = lines[:start_idx] + NEW.split('\n') + lines[end_idx+1:]
        with open('admin.js', 'w', encoding='utf-8') as f:
            f.write('\n'.join(new_lines))
        print(f"Fixed via line scan: lines {start_idx+1} to {end_idx+1}")
    else:
        print(f"Could not find block. start={start_idx}, end={end_idx}")
