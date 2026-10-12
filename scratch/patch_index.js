const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '..', 'index_recovered.html');
const destPath = path.join(__dirname, '..', 'index.html');

let content = fs.readFileSync(srcPath, 'utf8');

// Normalize all line endings to LF for easy replacement, then write back
content = content.replace(/\r\n/g, '\n');

// Replace Hero Actions to include 3D Button
const originalHeroActions = `<div class="hero-actions animate-in" data-delay="3">
        <a href="booking.html" class="btn btn-primary btn-lg glow-btn" id="hero-book-btn">
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"/></svg>
          Book Now
        </a>
        <a href="#services" class="btn btn-ghost btn-lg" id="hero-explore-btn">
          Explore Services
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
        </a>
      </div>`;

const newHeroActions = `<div class="hero-actions animate-in" data-delay="3">
        <a href="booking.html" class="btn btn-primary btn-lg glow-btn" id="hero-book-btn">
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"/></svg>
          Book Now
        </a>
        <button class="btn btn-secondary btn-lg btn-3d-flow animate-pulse-border" id="view-3d-flow-btn">
          <span class="live-ping-dot"></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" style="vertical-align:middle;margin-right:6px;display:inline-block;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          Explore Live 3D Flow
        </button>
        <a href="#services" class="btn btn-ghost btn-lg" id="hero-explore-btn">
          Explore Services
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
        </a>
      </div>`;

if (content.includes(originalHeroActions)) {
  content = content.replace(originalHeroActions, newHeroActions);
  console.log('Successfully injected 3D button in hero section');
} else {
  console.error('Could not find original hero actions');
}

// Append Modal before </body>
const modalMarkup = `  <!-- ========== INTERACTIVE 3D MODAL OVERLAY ========== -->
  <div id="flow-3d-modal" class="flow-3d-modal" aria-hidden="true" role="dialog">
    <div class="modal-3d-content">
      <button class="modal-3d-close" id="close-3d-modal" aria-label="Close Live 3D View">&times;</button>
      <div class="modal-3d-header">
        <h2>NeonServe Live Routing & Satisfaction Engine</h2>
        <p>Observe how we connect customers to certified technicians and deliver verified 5-star service in real time</p>
      </div>
      <div class="modal-3d-body">
        <canvas id="flow-3d-canvas"></canvas>
        <div class="modal-3d-status-panel">
          <div class="status-panel-title">Active Simulation Feed</div>
          <div id="sim-status-log" class="sim-status-log">
            Initializing simulation elements...
          </div>
        </div>
      </div>
      <div class="modal-3d-controls">
        <button id="sim-play-btn" class="sim-btn sim-btn-primary">
          Pause
        </button>
        <button id="sim-reset-btn" class="sim-btn">
          Restart Simulation
        </button>
      </div>
    </div>
  </div>

</body>`;

if (content.includes('</body>')) {
  content = content.replace('</body>', modalMarkup);
  console.log('Successfully injected 3D modal overlay structure');
} else {
  console.error('Could not find </body> tag');
}

// Write back with normalized endings
fs.writeFileSync(destPath, content.replace(/\n/g, '\r\n'), 'utf8');
console.log('Wrote complete updated index.html with CRLF endings');
