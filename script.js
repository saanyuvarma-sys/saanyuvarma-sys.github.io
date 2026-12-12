const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.topbar nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
});

const profileWrap = document.querySelector('.hero-profile-wrap');
const profileCard = document.querySelector('.profile-card');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (profileWrap && profileCard && !reduceMotion) {
  profileWrap.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const bounds = profileWrap.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    profileCard.style.setProperty('--tilt-x', `${x * 10}deg`);
    profileCard.style.setProperty('--tilt-y', `${-y * 8}deg`);
  });

  profileWrap.addEventListener('pointerleave', () => {
    profileCard.style.setProperty('--tilt-x', '0deg');
    profileCard.style.setProperty('--tilt-y', '0deg');
  });
}

// Project filtering tabs
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// Lab Note Modal Logic
const projectData = {
  '01': {
    tag: 'EMBEDDED SYSTEMS · ECE',
    id: 'EXP // 001',
    title: 'JointSense — Embedded Movement Monitoring',
    intro: 'A movement-monitoring engineering prototype converting physical joint motion into digital information using IMU sensors, embedded systems, and digital signal processing.',
    image: 'assets/sensor-module.png',
    github: 'https://github.com/saanyuvarma-sys/JointSense-Embedded-Movement-Monitor',
    objective: 'Interface an MPU6050 6-DoF accelerometer and gyroscope with an ESP32 microcontroller over I2C, perform sensor calibration, filter acceleration noise, and extract movement features.',
    takeaway: '“Sensors provide raw numbers, but signal processing turns them into human motion understanding. Building this taught me that calibration offsets, digital filtering, and threshold detection are essential to turning noisy real-world physics into reliable digital logic.”',
    tags: ['ESP32', 'MPU6050 IMU', 'I2C Bus', 'Signal Processing', 'Embedded C++', 'VLSI Exploration']
  },
  '02': {
    tag: 'DIGITAL DESIGN · RTL & VLSI',
    id: 'EXP // 002',
    title: 'UART Receiver — RTL Design & Verification',
    intro: 'A synthesizable Verilog UART receiver designed with an FSM architecture (IDLE, START_BIT, DATA_BITS, STOP_BIT) to capture 8-bit serial bitstreams, reconstruct bytes LSB-first, and detect framing errors with automated Icarus Verilog testbench verification.',
    image: 'assets/oscilloscope.png',
    github: 'https://github.com/saanyuvarma-sys/asic-protocol-stimulator',
    objective: 'Design and verify a synthesizable UART receiver in Verilog HDL. Implement finite-state machine sequencing to deserialize 8-bit data, check stop-bit framing validity, and verify test cases (8\'hA5, 8\'h3C, framing error) in Icarus Verilog and EPWave.',
    takeaway: '“Digital communication begins with clock synchronization and state machines. Building this receiver showed me how raw high/low electrical signals are converted into verifiable digital bytes, and why framing-error detection is critical for reliable data transfer.”',
    tags: ['Verilog HDL', 'SystemVerilog', 'FSM Architecture', 'Icarus Verilog', 'EPWave', 'Testbench Verification']
  },
  '03': {
    tag: 'VLSI & EMBEDDED · RTL DESIGN',
    id: 'EXP // 003',
    title: 'VLSI IoT Sensor Controller — Real-Time RTL Implementation',
    intro: 'Synthesizable Verilog RTL architecture for an on-chip IoT sensor controller. Features an automated threshold comparator and interrupt alert logic verified across test vectors via Icarus Verilog and EPWave timing diagrams.',
    image: 'assets/microcontroller-board.png',
    github: 'https://github.com/saanyuvarma-sys/VLSI-IoT-Chip-Design',
    objective: 'Design and functionally verify an on-chip IoT sensor monitoring controller in Verilog HDL. Validate synchronous latching of sensor_data into sensor_output registers and ensure alert is asserted only when sensor_data > threshold with zero false positives or simulation hazards.',
    takeaway: '“IoT edge nodes require ultra-lightweight RTL controllers that can evaluate sensor thresholds autonomously without waking the host core. Validating the register transfers and comparator flags in simulation provides a reliable blueprint for SoC integration.”',
    tags: ['Verilog HDL', 'VLSI Flow', 'IoT SoC', 'Threshold Comparator', 'Icarus Verilog', 'EPWave']
  }
};

const modal = document.querySelector('#project-modal');
const modalClose = document.querySelector('#modal-close');
const modalBackdrop = document.querySelector('.modal-backdrop');

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = button.dataset.openModal;
    const data = projectData[id];
    if (!data || !modal) return;

    document.querySelector('#modal-tag').textContent = data.tag;
    document.querySelector('#modal-id').textContent = data.id;
    document.querySelector('#modal-title').textContent = data.title;
    document.querySelector('#modal-intro').textContent = data.intro;
    document.querySelector('#modal-objective').textContent = data.objective;
    document.querySelector('#modal-takeaway').textContent = data.takeaway;
    
    const img = document.querySelector('#modal-img');
    img.src = data.image;
    img.alt = data.title;

    const tagsContainer = document.querySelector('#modal-tags');
    tagsContainer.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');

    const githubLink = document.querySelector('#modal-github-link');
    if (githubLink && data.github) {
      githubLink.href = data.github;
    }

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  });
});

const closeModal = () => {
  if (modal) {
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }
};

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    const windowEl = modal.querySelector('.modal-window');
    if (!windowEl) return;
    const rect = windowEl.getBoundingClientRect();
    const isInside = (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    );
    if (!isInside) {
      closeModal();
    }
  });
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModal();
  });
}

/* ==========================================================================
   LIVE REALISTIC HARDWARE BENCH SIMULATIONS (PROJECT-ALIGNED & ZERO-LAG)
   ========================================================================== */

(function initHardwareBenches() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. EXP // 001: JOINTSENSE — BIOMECHANICAL GONIOMETER & MOVEMENT MONITOR
     ------------------------------------------------------------------------ */
  const jointSlider = document.getElementById('joint-angle-slider');
  const jointAngleVal = document.getElementById('joint-angle-value');
  const jointRomLabel = document.getElementById('joint-rom-label');
  const boneDistalGroup = document.getElementById('bone-distal-group');
  const goniometerArc = document.getElementById('goniometer-arc');
  const goniometerText = document.getElementById('goniometer-text');
  const presetPills = document.querySelectorAll('.joint-preset-pills .preset-pill');
  const btnWalkCycle = document.getElementById('btn-test-motion');
  const imuSparklineCanvas = document.getElementById('imu-sparkline-canvas');
  const jointBench = document.getElementById('jointsense-bench');

  let currentJointAngle = 38.4;
  let isWalking = false;
  let walkTime = 0;
  let walkAnimId = null;
  let isJointVisible = true;

  // Geometry: Pivot is at (120, 95).
  // Distal bone at 0 deg points down to (120, 165).
  // Rotating clockwise swings shin backward (to the left in screen view).
  function updateJointDisplay(angle, syncSlider = true) {
    currentJointAngle = Math.max(10, Math.min(115, angle));
    if (syncSlider && jointSlider) {
      jointSlider.value = currentJointAngle;
    }

    if (jointAngleVal) {
      jointAngleVal.textContent = `${currentJointAngle.toFixed(1)}°`;
    }

    // Rotate distal limb in SVG
    if (boneDistalGroup) {
      boneDistalGroup.setAttribute('transform', `rotate(${currentJointAngle}, 120, 95)`);
    }

    // Update goniometer arc path
    if (goniometerArc) {
      const r = 36;
      const cx = 120;
      const cy = 95;
      const rad = (currentJointAngle * Math.PI) / 180;
      const startX = cx;
      const startY = cy + r;
      const endX = cx - r * Math.sin(rad);
      const endY = cy + r * Math.cos(rad);
      const largeArc = currentJointAngle > 180 ? 1 : 0;
      goniometerArc.setAttribute('d', `M ${startX} ${startY} A ${r} ${r} 0 ${largeArc} 1 ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    }

    // Update goniometer degree text
    if (goniometerText) {
      const rText = 48;
      const cx = 120;
      const cy = 95;
      const midRad = (currentJointAngle * 0.5 * Math.PI) / 180;
      const tx = cx - rText * Math.sin(midRad);
      const ty = cy + rText * Math.cos(midRad) + 3;
      goniometerText.setAttribute('x', tx.toFixed(1));
      goniometerText.setAttribute('y', ty.toFixed(1));
      goniometerText.textContent = `${currentJointAngle.toFixed(1)}°`;
    }

    // Update ROM clinical status
    if (jointRomLabel) {
      if (currentJointAngle < 20) {
        jointRomLabel.innerHTML = '<span class="pulse-lime"></span> TERMINAL EXTENSION';
      } else if (currentJointAngle <= 55) {
        jointRomLabel.innerHTML = '<span class="pulse-lime"></span> NORMAL GAIT STANCE';
      } else if (currentJointAngle <= 85) {
        jointRomLabel.innerHTML = '<span class="pulse-amber"></span> MID-STANCE FLEXION';
      } else {
        jointRomLabel.innerHTML = '<span class="pulse-red"></span> DEEP SQUAT / LIMIT';
      }
    }

    // Preset pills active state
    presetPills.forEach((pill) => {
      const pAngle = parseFloat(pill.dataset.angle);
      if (Math.abs(pAngle - currentJointAngle) < 1.0) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  }

  // Slider input listener
  if (jointSlider) {
    jointSlider.addEventListener('input', (e) => {
      if (isWalking) stopWalkCycle();
      updateJointDisplay(parseFloat(e.target.value), false);
    });
  }

  // Presets listeners
  presetPills.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isWalking) stopWalkCycle();
      const targetAngle = parseFloat(pill.dataset.angle);
      updateJointDisplay(targetAngle, true);
    });
  });

  // Walk Cycle simulation
  function stepWalkCycle() {
    if (!isWalking) return;
    walkTime += 0.032;
    // Human gait knee flexion oscillation (14° to 62°)
    const mid = 38.0;
    const amp = 24.0;
    const computedAngle = mid + Math.sin(walkTime * 2.2) * amp;
    updateJointDisplay(computedAngle, true);
    walkAnimId = requestAnimationFrame(stepWalkCycle);
  }

  function startWalkCycle() {
    isWalking = true;
    if (btnWalkCycle) {
      btnWalkCycle.innerHTML = '<span class="pulse-amber"></span> ■ STOP CYCLE';
      btnWalkCycle.classList.add('active');
    }
    walkAnimId = requestAnimationFrame(stepWalkCycle);
  }

  function stopWalkCycle() {
    isWalking = false;
    if (walkAnimId) {
      cancelAnimationFrame(walkAnimId);
      walkAnimId = null;
    }
    if (btnWalkCycle) {
      btnWalkCycle.innerHTML = '<span class="pulse-lime"></span> ⟳ WALK CYCLE';
      btnWalkCycle.classList.remove('active');
    }
  }

  if (btnWalkCycle) {
    btnWalkCycle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isWalking) {
        stopWalkCycle();
      } else {
        startWalkCycle();
      }
    });
  }

  // Live IMU complementary filter sparkline
  const sparkHistory = new Array(28).fill(38.4);
  function drawSparkline() {
    if (!imuSparklineCanvas || !imuSparklineCanvas.getContext || !isJointVisible) return;
    const ctx = imuSparklineCanvas.getContext('2d');
    const w = imuSparklineCanvas.width;
    const h = imuSparklineCanvas.height;

    sparkHistory.shift();
    sparkHistory.push(currentJointAngle + (Math.random() - 0.5) * 0.6);

    ctx.clearRect(0, 0, w, h);

    // Center graticule
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h / 2));
    ctx.lineTo(w, Math.round(h / 2));
    ctx.stroke();

    // Lime dynamic displacement trace
    ctx.strokeStyle = '#c8f169';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let i = 0; i < sparkHistory.length; i++) {
      const x = (i / (sparkHistory.length - 1)) * w;
      const norm = Math.max(0, Math.min(1, (sparkHistory[i] - 10) / 105));
      const y = h - (norm * (h - 4) + 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  setInterval(drawSparkline, 120);
  updateJointDisplay(38.4, true);

  /* ------------------------------------------------------------------------
     2. EXP // 002: VLSI-AUTOPILOT — TIMING ANALYZER & SYNTHESIS BENCH
     ------------------------------------------------------------------------ */
  const vlsiWaveCanvas = document.getElementById('vlsi-waveform-canvas');
  const btnShowWave = document.getElementById('btn-show-wave');
  const btnShowSynth = document.getElementById('btn-show-synth');
  const btnRunTb = document.getElementById('btn-run-tb');
  const logicScreenView = document.getElementById('logic-screen-view');
  const synthScreenView = document.getElementById('synthesis-screen-view');
  const vlsiConsole = document.getElementById('vlsi-console');
  const scopeFreqMeta = document.getElementById('scope-meta-freq');
  const vlsiBench = document.getElementById('vlsi-interactive-bench');

  let isVlsiVisible = true;
  let vlsiPhase = 0;
  let vlsiAnimId = null;

  // Toggle View (Waveforms vs Verification Results Table)
  if (btnShowWave && btnShowSynth && logicScreenView && synthScreenView) {
    btnShowWave.addEventListener('click', (e) => {
      e.stopPropagation();
      btnShowWave.classList.add('active');
      btnShowSynth.classList.remove('active');
      logicScreenView.style.display = 'block';
      synthScreenView.style.display = 'none';
      if (scopeFreqMeta) scopeFreqMeta.textContent = 'EPWAVE: 8-BIT LSB-FIRST · rx_done';
      if (!vlsiAnimId && isVlsiVisible) {
        drawWaveforms();
      }
    });

    btnShowSynth.addEventListener('click', (e) => {
      e.stopPropagation();
      btnShowSynth.classList.add('active');
      btnShowWave.classList.remove('active');
      logicScreenView.style.display = 'none';
      synthScreenView.style.display = 'block';
      if (scopeFreqMeta) scopeFreqMeta.textContent = 'EDA PLAYGROUND: 3/3 SCENARIOS MET';
      if (vlsiAnimId) {
        cancelAnimationFrame(vlsiAnimId);
        vlsiAnimId = null;
      }
    });
  }

  // Run Testbench Button
  if (btnRunTb && vlsiConsole) {
    btnRunTb.addEventListener('click', (e) => {
      e.stopPropagation();
      btnRunTb.textContent = '⏳ RUNNING...';
      btnRunTb.disabled = true;
      vlsiConsole.innerHTML = '<code>&gt; [ICARUS] Compiling design.sv &amp; testbench.sv...</code>';

      setTimeout(() => {
        vlsiConsole.innerHTML = '<code>&gt; [ICARUS] tb_uart_rx.v: <b class="text-lime">3/3 SCENARIOS PASSED</b> · Zero Hazards (0.012s)</code>';
        btnRunTb.textContent = '✓ 3/3 PASS';
        setTimeout(() => {
          btnRunTb.textContent = '▷ RUN TB';
          btnRunTb.disabled = false;
        }, 2200);
      }, 400);
    });
  }

  // Draw Logic Waveforms on Canvas
  function drawWaveforms() {
    if (!vlsiWaveCanvas || !vlsiWaveCanvas.getContext) return;
    if (!isVlsiVisible || (logicScreenView && logicScreenView.style.display === 'none')) {
      vlsiAnimId = null;
      return;
    }

    const ctx = vlsiWaveCanvas.getContext('2d');
    const width = 280;
    const height = 122;

    ctx.fillStyle = '#020703';
    ctx.fillRect(0, 0, width, height);

    // Timing grid lines
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.12)';
    const stepX = 28;
    ctx.beginPath();
    for (let x = stepX; x < width; x += stepX) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    ctx.stroke();

    // Baseline dividers
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.2)';
    ctx.beginPath();
    [30, 60, 90].forEach((y) => {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    });
    ctx.stroke();

    if (!isReducedMotion) {
      vlsiPhase += 0.04;
    }

    const cycleW = 28;
    const clkOffset = (vlsiPhase * 14) % cycleW;

    // Channel 1: CLK 100MHz (Green)
    ctx.save();
    ctx.strokeStyle = '#39ff14';
    ctx.lineWidth = 1.3;
    const clkHigh = 10;
    const clkLow = 24;
    ctx.beginPath();
    for (let x = -cycleW; x < width + cycleW; x += cycleW) {
      const sx = x - clkOffset;
      ctx.moveTo(sx, clkLow);
      ctx.lineTo(sx, clkHigh);
      ctx.lineTo(sx + cycleW / 2, clkHigh);
      ctx.lineTo(sx + cycleW / 2, clkLow);
      ctx.lineTo(sx + cycleW, clkLow);
    }
    ctx.stroke();

    ctx.fillStyle = '#39ff14';
    ctx.font = '600 7px monospace';
    ctx.fillText('CLK 100MHz', 4, 20);
    ctx.restore();

    // Channel 2: UART_RX 0x5A (Cyan)
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.3;
    const uHigh = 38;
    const uLow = 54;
    const bitW = cycleW * 1.5;
    const uOffset = (vlsiPhase * 10) % (bitW * 12);
    const uartBits = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0];

    ctx.beginPath();
    let prevY = uHigh;
    for (let i = 0; i < uartBits.length; i++) {
      const bx = i * bitW - uOffset;
      const by = uartBits[i] === 1 ? uHigh : uLow;
      if (i === 0) {
        ctx.moveTo(bx, by);
      } else {
        ctx.lineTo(bx, prevY);
        ctx.lineTo(bx, by);
      }
      ctx.lineTo(bx + bitW, by);
      prevY = by;
    }
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 7px monospace';
    ctx.fillText('UART_RX 0x5A', 4, 49);
    ctx.restore();

    // Channel 3: FSM_ST (Gold)
    ctx.save();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.2;
    const fsmHigh = 68;
    const fsmMid = 76;
    const fsmLow = 84;
    const stateW = cycleW * 2;
    const stateOffset = (vlsiPhase * 12) % (stateW * 4);
    const states = ['IDLE', 'RX_BYTE', 'EXEC_ALU', 'TX_ACK', 'IDLE', 'RX_BYTE'];

    for (let i = 0; i < states.length; i++) {
      const sx = i * stateW - stateOffset;
      ctx.beginPath();
      ctx.moveTo(sx, fsmMid);
      ctx.lineTo(sx + 3, fsmHigh);
      ctx.lineTo(sx + stateW - 3, fsmHigh);
      ctx.lineTo(sx + stateW, fsmMid);
      ctx.lineTo(sx + stateW - 3, fsmLow);
      ctx.lineTo(sx + 3, fsmLow);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.font = '6px monospace';
      if (sx + 8 > 0 && sx + 8 < width) {
        ctx.fillText(states[i], sx + 8, fsmMid + 2);
      }
    }

    ctx.fillStyle = '#facc15';
    ctx.font = '600 7px monospace';
    ctx.fillText('FSM_ST', 4, 79);
    ctx.restore();

    // Channel 4: DATA_BUS[7:0] (Lime)
    ctx.save();
    ctx.strokeStyle = '#c8f169';
    ctx.lineWidth = 1.2;
    const busHigh = 98;
    const busMid = 106;
    const busLow = 114;
    const busVals = ["8'h00", "8'h5A", "8'hA5", "8'hFF", "8'h3C"];

    for (let i = 0; i < busVals.length; i++) {
      const bx = i * stateW - stateOffset;
      ctx.beginPath();
      ctx.moveTo(bx, busMid);
      ctx.lineTo(bx + 3, busHigh);
      ctx.lineTo(bx + stateW - 3, busHigh);
      ctx.lineTo(bx + stateW, busMid);
      ctx.lineTo(bx + stateW - 3, busLow);
      ctx.lineTo(bx + 3, busLow);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = '#d9f99d';
      ctx.font = '6px monospace';
      if (bx + 10 > 0 && bx + 10 < width) {
        ctx.fillText(busVals[i], bx + 10, busMid + 2);
      }
    }

    ctx.fillStyle = '#c8f169';
    ctx.font = '600 7px monospace';
    ctx.fillText('DATA_BUS', 4, 109);
    ctx.restore();

    // Timing Measurement Cursor
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = 'rgba(255, 204, 0, 0.85)';
    ctx.lineWidth = 1;
    const cursorX = 168;
    ctx.beginPath();
    ctx.moveTo(cursorX, 6);
    ctx.lineTo(cursorX, height - 4);
    ctx.stroke();

    ctx.fillStyle = '#ffcc00';
    ctx.font = '6px monospace';
    ctx.fillText('Δt: 6.0ns', cursorX + 4, 14);
    ctx.restore();

    vlsiAnimId = requestAnimationFrame(drawWaveforms);
  }

  if (vlsiWaveCanvas) {
    drawWaveforms();
  }

  /* ------------------------------------------------------------------------
     3. EXP // 003: VLSI IOT SENSOR CONTROLLER & COMPARATOR BENCH
     ------------------------------------------------------------------------ */
  const chipSensorSlider = document.getElementById('chip-sensor-slider');
  const chipValDec = document.getElementById('chip-val-dec');
  const chipValHex = document.getElementById('chip-val-hex');
  const chipBitBus = document.getElementById('chip-bit-bus');
  const compCard = document.getElementById('comparator-status-card');
  const chipAlertBadge = document.getElementById('chip-alert-badge');
  const compInSensor = document.getElementById('comp-in-sensor');
  const compOutFlag = document.getElementById('comp-out-flag');
  const chipAlertStrobe = document.getElementById('chip-alert-strobe');
  const regSensorVal = document.getElementById('reg-sensor-val');
  const regOutVal = document.getElementById('reg-out-val');
  const regAlertVal = document.getElementById('reg-alert-val');
  const regAlertCell = document.getElementById('reg-alert-cell');
  const chipConsole = document.getElementById('chip-console');

  const btnTbCase1 = document.getElementById('btn-tb-case1');
  const btnTbCase2 = document.getElementById('btn-tb-case2');
  const btnTbCase3 = document.getElementById('btn-tb-case3');
  const btnChipRst = document.getElementById('btn-chip-rst');

  const CHIP_THRESHOLD = 100;
  let simTimeNs = 40;

  function updateIoTChipSimulation(sensorVal, isReset = false) {
    const val = isReset ? 0 : Math.max(0, Math.min(255, parseInt(sensorVal, 10) || 0));
    const hex = '0x' + val.toString(16).toUpperCase().padStart(2, '0');
    const binStr = val.toString(2).padStart(8, '0');
    const isAlert = !isReset && (val > CHIP_THRESHOLD);
    simTimeNs += 15;

    // Update Slider
    if (chipSensorSlider && !isReset) {
      chipSensorSlider.value = val;
    }

    // Update Readouts
    if (chipValDec) chipValDec.textContent = isReset ? '0 (RST)' : val;
    if (chipValHex) chipValHex.textContent = hex;

    // Update 8-Bit Bus
    if (chipBitBus) {
      chipBitBus.innerHTML = '';
      for (let i = 0; i < 8; i++) {
        const bitIdx = 7 - i;
        const bitVal = binStr[i];
        const cell = document.createElement('div');
        cell.className = 'bit-cell' + (bitVal === '1' ? ' is-high' : '');
        cell.innerHTML = `<span class="bit-num">[${bitIdx}]</span><span class="bit-val">${bitVal}</span>`;
        chipBitBus.appendChild(cell);
      }
    }

    // Update Comparator Visuals
    if (compInSensor) compInSensor.textContent = val;
    if (compOutFlag) {
      compOutFlag.textContent = isAlert ? '1' : '0';
      compOutFlag.className = 'comp-out ' + (isAlert ? 'val-alert' : 'val-safe');
    }

    if (compCard) {
      compCard.classList.toggle('is-alert', isAlert);
    }

    if (chipAlertBadge) {
      if (isReset) {
        chipAlertBadge.className = 'alert-status-pill st-safe';
        chipAlertBadge.textContent = 'RESET ACTIVE · CLR';
      } else if (isAlert) {
        chipAlertBadge.className = 'alert-status-pill st-alert';
        chipAlertBadge.textContent = 'ALERT = 1 (INTERRUPT!)';
      } else {
        chipAlertBadge.className = 'alert-status-pill st-safe';
        chipAlertBadge.textContent = 'ALERT = 0 (NORMAL)';
      }
    }

    if (chipAlertStrobe) {
      chipAlertStrobe.className = 'comp-strobe ' + (isAlert ? 'alert' : 'safe');
    }

    // Update Register Bank
    if (regSensorVal) regSensorVal.textContent = hex;
    if (regOutVal) regOutVal.textContent = hex;
    if (regAlertVal) regAlertVal.textContent = isAlert ? "1'b1" : "1'b0";

    if (regAlertCell) {
      regAlertCell.classList.toggle('alert-active', isAlert);
    }

    // Update Console
    if (chipConsole) {
      if (isReset) {
        chipConsole.innerHTML = `<code>&gt; [@${simTimeNs}ns] ASYNC_RESET_N asserted -> sensor_output&lt;=0, alert&lt;=0</code>`;
      } else if (isAlert) {
        chipConsole.innerHTML = `<code>&gt; [@${simTimeNs}ns] <b style="color:#ff6b6b">EXCEEDED</b> SENSOR=${val} &gt; 100 -&gt; alert=1'b1 (INTERRUPT)</code>`;
      } else {
        chipConsole.innerHTML = `<code>&gt; [@${simTimeNs}ns] SENSOR=${val} &lt;= 100 -&gt; alert=1'b0 (PASS · NORMAL)</code>`;
      }
    }
  }

  // Event Listeners for IoT Chip Bench
  if (chipSensorSlider) {
    chipSensorSlider.addEventListener('input', (e) => {
      updateIoTChipSimulation(e.target.value);
    });
  }

  if (btnTbCase1) {
    btnTbCase1.addEventListener('click', (e) => {
      e.stopPropagation();
      updateIoTChipSimulation(50);
    });
  }

  if (btnTbCase2) {
    btnTbCase2.addEventListener('click', (e) => {
      e.stopPropagation();
      updateIoTChipSimulation(150);
    });
  }

  if (btnTbCase3) {
    btnTbCase3.addEventListener('click', (e) => {
      e.stopPropagation();
      updateIoTChipSimulation(80);
    });
  }

  if (btnChipRst) {
    btnChipRst.addEventListener('click', (e) => {
      e.stopPropagation();
      updateIoTChipSimulation(0, true);
      setTimeout(() => {
        updateIoTChipSimulation(50);
      }, 900);
    });
  }

  // Initial State: 50
  updateIoTChipSimulation(50);

  /* ------------------------------------------------------------------------
     4. VIEWPORT INTERSECTION OBSERVERS (PAUSE OFF-SCREEN ANIMATIONS)
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    if (jointBench) {
      const jointObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isJointVisible = entry.isIntersecting;
          if (!isJointVisible && isWalking) {
            stopWalkCycle();
          }
        });
      }, { threshold: 0.05 });
      jointObserver.observe(jointBench);
    }

    if (vlsiBench && vlsiWaveCanvas) {
      const vlsiObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVlsiVisible = entry.isIntersecting;
          if (isVlsiVisible && !vlsiAnimId && logicScreenView && logicScreenView.style.display !== 'none') {
            drawWaveforms();
          }
        });
      }, { threshold: 0.05 });
      vlsiObserver.observe(vlsiBench);
    }
  }
})();

/* ==========================================================================
   SCROLLING ANIMATIONS & HIGH-PERFORMANCE 60FPS SCROLL ENGINE
   ========================================================================== */

(function initScrollAnimations() {
  const progressBar = document.getElementById('scroll-progress');
  const topbar = document.querySelector('.topbar');
  const navLinks = document.querySelectorAll('.topbar nav a');
  const sections = document.querySelectorAll('section[id], main[id]');
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;
  let cachedOffsets = [];

  function updateSectionOffsets() {
    cachedOffsets = Array.from(sections).map((sec) => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop - 140,
      bottom: sec.offsetTop + sec.offsetHeight - 140
    }));
  }

  // Pre-calculate on load and resize only (avoids layout thrashing during scroll)
  updateSectionOffsets();
  window.addEventListener('resize', updateSectionOffsets, { passive: true });

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // 1. Scroll progress bar
        if (progressBar && docHeight > 0) {
          const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
          progressBar.style.width = `${progress}%`;
        }

        // 2. Frosted sticky header shadow
        if (topbar) {
          topbar.classList.toggle('scrolled', scrollTop > 35);
        }

        // 3. Navigation spy
        for (let i = cachedOffsets.length - 1; i >= 0; i--) {
          const sec = cachedOffsets[i];
          if (scrollTop >= sec.top && scrollTop <= sec.bottom) {
            navLinks.forEach((link) => {
              if (link.getAttribute('href') === `#${sec.id}`) {
                link.classList.add('active');
              } else {
                link.classList.remove('active');
              }
            });
            break;
          }
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll('.scroll-reveal');
  if ('IntersectionObserver' in window && !isReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }
})();



