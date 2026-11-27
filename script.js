(() => {
  const STORAGE_KEY = 'lifestats_profiles_v1';
  const SOUND_KEY = 'lifestats_sound_v1';
  const THEME_KEY = 'lifestats_theme_v1';

  const ZODIAC_DATA = [
    { name: 'Capricorn', symbol: '♑', start: [12, 22], end: [1, 19], element: 'Earth', planet: 'Saturn', modality: 'Cardinal', gradient: 'linear-gradient(135deg, #334155, #0F172A)', bird: 'Mountain Eagle', birdEmoji: '🦅', colorName: 'Midnight Slate', colorHex: '#334155', flower: 'Ivy & Carnation', gemstone: 'Garnet', compat: 'Taurus, Virgo', nature: 'Grounded, patient, and quietly ambitious. You build things that last and value loyalty, discipline, and steady progress over fleeting hype.' },
    { name: 'Aquarius', symbol: '♒', start: [1, 20], end: [2, 18], element: 'Air', planet: 'Uranus', modality: 'Fixed', gradient: 'linear-gradient(135deg, #0EA5E9, #2563EB)', bird: 'Peregrine Falcon', birdEmoji: '🪽', colorName: 'Electric Sky', colorHex: '#0EA5E9', flower: 'Orchid', gemstone: 'Amethyst', compat: 'Gemini, Libra', nature: 'Independent, inventive, and future-minded. You notice patterns others miss and feel most alive when exploring original ideas and helping communities.' },
    { name: 'Pisces', symbol: '♓', start: [2, 19], end: [3, 20], element: 'Water', planet: 'Neptune', modality: 'Mutable', gradient: 'linear-gradient(135deg, #3B82F6, #7C3AED)', bird: 'Kingfisher & Swan', birdEmoji: '🦢', colorName: 'Seafoam Indigo', colorHex: '#4F46E5', flower: 'Water Lily', gemstone: 'Aquamarine', compat: 'Cancer, Scorpio', nature: 'Deeply intuitive, empathetic, and imaginative. You absorb the mood of every room, express emotion through creativity, and find peace near water, music, and quiet reflection.' },
    { name: 'Aries', symbol: '♈', start: [3, 21], end: [4, 19], element: 'Fire', planet: 'Mars', modality: 'Cardinal', gradient: 'linear-gradient(135deg, #EF4444, #F97316)', bird: 'Red-Tailed Hawk', birdEmoji: '🦅', colorName: 'Crimson Flame', colorHex: '#EF4444', flower: 'Honeysuckle', gemstone: 'Diamond', compat: 'Leo, Sagittarius', nature: 'Bold, energetic, and pioneering. You act with courage, hate waiting on the sidelines, and spark momentum wherever you go.' },
    { name: 'Taurus', symbol: '♉', start: [4, 20], end: [5, 20], element: 'Earth', planet: 'Venus', modality: 'Fixed', gradient: 'linear-gradient(135deg, #10B981, #047857)', bird: 'Emerald Dove', birdEmoji: '🕊️', colorName: 'Forest Sage', colorHex: '#10B981', flower: 'Poppy & Rose', gemstone: 'Emerald', compat: 'Virgo, Capricorn', nature: 'Steadfast, sensory, and warm-hearted. You appreciate tactile beauty, good food, calm routines, and unwavering honesty.' },
    { name: 'Gemini', symbol: '♊', start: [5, 21], end: [6, 20], element: 'Air', planet: 'Mercury', modality: 'Mutable', gradient: 'linear-gradient(135deg, #F59E0B, #EAB308)', bird: 'Hummingbird', birdEmoji: '🐦', colorName: 'Sunlit Amber', colorHex: '#F59E0B', flower: 'Lavender', gemstone: 'Pearl', compat: 'Libra, Aquarius', nature: 'Curious, quick-witted, and adaptable. Your mind thrives on conversation, learning new skills, and connecting unexpected ideas.' },
    { name: 'Cancer', symbol: '♋', start: [6, 21], end: [7, 22], element: 'Water', planet: 'Moon', modality: 'Cardinal', gradient: 'linear-gradient(135deg, #6366F1, #38BDF8)', bird: 'White Heron', birdEmoji: '🪿', colorName: 'Moonlight Silver', colorHex: '#94A3B8', flower: 'White Rose', gemstone: 'Ruby', compat: 'Scorpio, Pisces', nature: 'Protective, perceptive, and deeply loyal. You remember small details about the people you care for and create warmth wherever home is.' },
    { name: 'Leo', symbol: '♌', start: [7, 23], end: [8, 22], element: 'Fire', planet: 'Sun', modality: 'Fixed', gradient: 'linear-gradient(135deg, #F97316, #EAB308)', bird: 'Peacock', birdEmoji: '🦚', colorName: 'Royal Gold', colorHex: '#D97706', flower: 'Sunflower', gemstone: 'Peridot', compat: 'Aries, Sagittarius', nature: 'Radiant, generous, and expressive. You lead with heart, lift up the people around you, and turn ordinary moments into celebrations.' },
    { name: 'Virgo', symbol: '♍', start: [8, 23], end: [9, 22], element: 'Earth', planet: 'Mercury', modality: 'Mutable', gradient: 'linear-gradient(135deg, #14B8A6, #0F766E)', bird: 'Barn Swallow', birdEmoji: '🐦', colorName: 'Olive Teal', colorHex: '#0D9488', flower: 'Buttercup', gemstone: 'Sapphire', compat: 'Taurus, Capricorn', nature: 'Observant, thoughtful, and detail-oriented. You bring order to chaos, care deeply about craft, and show love through practical help.' },
    { name: 'Libra', symbol: '♎', start: [9, 23], end: [10, 22], element: 'Air', planet: 'Venus', modality: 'Cardinal', gradient: 'linear-gradient(135deg, #EC4899, #8B5CF6)', bird: 'Bluebird', birdEmoji: '🐦', colorName: 'Rose Quartz', colorHex: '#EC4899', flower: 'Hydrangea', gemstone: 'Opal', compat: 'Gemini, Aquarius', nature: 'Harmonious, diplomatic, and aesthetically tuned. You seek fairness, notice symmetry and beauty everywhere, and bring people together.' },
    { name: 'Scorpio', symbol: '♏', start: [10, 23], end: [11, 21], element: 'Water', planet: 'Pluto', modality: 'Fixed', gradient: 'linear-gradient(135deg, #991B1B, #581C87)', bird: 'Raven', birdEmoji: '🐦‍⬛', colorName: 'Deep Burgundy', colorHex: '#991B1B', flower: 'Chrysanthemum', gemstone: 'Topaz', compat: 'Cancer, Pisces', nature: 'Intense, magnetic, and resilient. You look beneath the surface, value authenticity over small talk, and transform challenges into strength.' },
    { name: 'Sagittarius', symbol: '♐', start: [11, 22], end: [12, 21], element: 'Fire', planet: 'Jupiter', modality: 'Mutable', gradient: 'linear-gradient(135deg, #7C3AED, #EC4899)', bird: 'Albatross', birdEmoji: '🕊️', colorName: 'Royal Violet', colorHex: '#7C3AED', flower: 'Narcissus', gemstone: 'Turquoise', compat: 'Aries, Leo', nature: 'Adventurous, optimistic, and philosophical. You crave open horizons, honest humor, and experiences that expand how you see the world.' }
  ];

  const CHINESE_ZODIAC = ['Rat 🐀', 'Ox 🐂', 'Tiger 🐅', 'Rabbit 🐇', 'Dragon 🐉', 'Snake 🐍', 'Horse 🐎', 'Goat 🐐', 'Monkey 🐒', 'Rooster 🐓', 'Dog 🐕', 'Pig 🐖'];
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  let soundEnabled = true;
  let theme = 'ivory';
  try {
    const savedSound = localStorage.getItem(SOUND_KEY);
    if (savedSound !== null) soundEnabled = savedSound === 'true';
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) theme = savedTheme;
  } catch (e) {}

  document.body.setAttribute('data-theme', theme);
  document.getElementById('themeSelect').value = theme;

  let audioCtx = null, tickTimer = null, currentProfileExport = null, activeSignName = 'Pisces';

  function playChime(freq = 523.25, duration = 0.18) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playRevealChord() {
    [523.25, 659.25, 783.99].forEach((f, i) => setTimeout(() => playChime(f, 0.28), i * 85));
  }

  function isValidCalendarDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) return false;
    const maxYear = new Date().getFullYear();
    if (year < 1900 || year > maxYear || month < 1 || month > 12 || day < 1) return false;
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    const daysInMonth = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day > daysInMonth[month - 1]) return false;
    const candidate = new Date(year, month - 1, day);
    return candidate <= new Date();
  }

  function getZodiac(day, month) {
    for (const z of ZODIAC_DATA) {
      const [sm, sd] = z.start, [em, ed] = z.end;
      if (sm > em) {
        if ((month === sm && day >= sd) || (month === em && day <= ed)) return z;
      } else if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return z;
      }
    }
    return ZODIAC_DATA[2];
  }

  function calcLifePath(d, m, y) {
    const reduce = (n) => {
      while (n > 9 && n !== 11 && n !== 22) n = String(n).split('').reduce((a, b) => a + Number(b), 0);
      return n;
    };
    return reduce(reduce(d) + reduce(m) + reduce(y));
  }

  function getTimeAura(timeStr) {
    if (!timeStr) return 'Balanced Daylight Aura';
    const hour = parseInt(timeStr.split(':')[0], 10);
    if (hour >= 5 && hour < 10) return 'Dawn Rising — fresh, hopeful, and observant';
    if (hour >= 10 && hour < 16) return 'Solar Zenith — expressive, active, and clear-minded';
    if (hour >= 16 && hour < 21) return 'Golden Dusk — reflective, artistic, and warm';
    return 'Midnight Starlight — intuitive, deep, and nocturnal';
  }

  function formatNum(n) { return Math.floor(n).toLocaleString('en-US'); }
  function loadProfiles() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; } }
  function writeProfiles(list) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {} updateSavedCount(); }
  function saveProfile(entry) {
    const list = loadProfiles().filter((p) => !(p.name === entry.name && p.day === entry.day && p.month === entry.month && p.year === entry.year));
    list.unshift(entry);
    writeProfiles(list.slice(0, 12));
  }

  function updateSavedCount() { document.getElementById('savedCount').textContent = String(loadProfiles().length); }
  function updateSoundUI() {
    document.getElementById('soundBtn').textContent = soundEnabled ? '🔊' : '🔇';
    document.getElementById('modalSoundToggle').textContent = soundEnabled ? 'On' : 'Off';
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(SOUND_KEY, String(soundEnabled)); } catch (e) {}
    updateSoundUI();
    if (soundEnabled) playChime(660, 0.14);
  }

  const dayInput = document.getElementById('dayInput');
  const monthInput = document.getElementById('monthInput');
  const yearInput = document.getElementById('yearInput');
  dayInput.addEventListener('input', () => { if (dayInput.value.length >= 2 && Number(dayInput.value) > 3) monthInput.focus(); });
  monthInput.addEventListener('input', () => { if (monthInput.value.length >= 2 && Number(monthInput.value) > 1) yearInput.focus(); });

  function renderProfile(data) {
    const { name, day, month, year, time, place } = data;
    const [hh, mm] = (time || '08:30').split(':').map(Number);
    const birthDate = new Date(year, month - 1, day, hh || 0, mm || 0, 0);
    const now = new Date();
    const zodiac = getZodiac(day, month);
    activeSignName = zodiac.name;
    const lifePath = calcLifePath(day, month, year);
    const chinese = CHINESE_ZODIAC[(year - 4) % 12];
    const weekday = WEEKDAYS[birthDate.getDay()];

    document.getElementById('zodiacOrb').textContent = zodiac.symbol;
    document.getElementById('zodiacOrb').style.background = zodiac.gradient;

    const cleanName = (name || '').trim();
    const displayName = cleanName || 'Your';
    document.getElementById('profileHeading').textContent = `${displayName === 'Your' ? 'Your' : displayName + "'s"} ${zodiac.name} Profile`;
    document.getElementById('profileSubheading').textContent =
      `Born on a ${weekday}${place ? ' in ' + place : ''} · ${zodiac.element} Sign · Life Path ${lifePath}`;

    const diffMs = Math.max(0, now - birthDate);
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalWeeks = Math.floor(totalDays / 7);
    const moonCycles = Math.floor(totalDays / 29.53);
    const heartbeats = Math.floor(totalMinutes * 72);

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    if (days < 0) { months -= 1; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (months < 0) { years -= 1; months += 12; }

    let nextBday = new Date(now.getFullYear(), month - 1, day, hh || 0, mm || 0, 0);
    if (nextBday <= now) nextBday = new Date(now.getFullYear() + 1, month - 1, day, hh || 0, mm || 0, 0);
    document.getElementById('bdayTitle').textContent = `🎂 Countdown to Age ${years + 1}`;

    function updateLiveTimers() {
      const curNow = Date.now();
      const secEl = document.getElementById('secondsVal');
      if (secEl) secEl.textContent = formatNum(Math.max(0, Math.floor((curNow - birthDate.getTime()) / 1000)));
      const bdayEl = document.getElementById('bdayTimer');
      if (bdayEl) {
        const rem = Math.max(0, Math.floor((nextBday.getTime() - curNow) / 1000));
        const d = Math.floor(rem / 86400);
        const h = Math.floor((rem % 86400) / 3600);
        const m = Math.floor((rem % 3600) / 60);
        const s = rem % 60;
        bdayEl.textContent = `${d}d : ${String(h).padStart(2,'0')}h : ${String(m).padStart(2,'0')}m : ${String(s).padStart(2,'0')}s`;
      }
    }

    document.getElementById('statsGrid').innerHTML = `
      <div class="stat-box"><div class="stat-value">${years}y ${months}m ${days}d</div><div class="stat-label">Exact Age</div></div>
      <div class="stat-box"><div class="stat-value">${formatNum(totalWeeks)}</div><div class="stat-label">Weeks Lived</div></div>
      <div class="stat-box"><div class="stat-value">${formatNum(totalDays)}</div><div class="stat-label">Days Lived</div></div>
      <div class="stat-box"><div class="stat-value">${formatNum(totalHours)}</div><div class="stat-label">Hours Lived</div></div>
      <div class="stat-box"><div class="stat-value">${formatNum(heartbeats)}</div><div class="stat-label">Est. Heartbeats</div></div>
      <div class="stat-box"><div class="stat-value">${formatNum(moonCycles)}</div><div class="stat-label">Moon Cycles</div></div>
      <div class="stat-box"><div class="stat-value">${years + 1}</div><div class="stat-label">Next Age</div></div>
      <div class="stat-box"><div class="stat-value" id="secondsVal">${formatNum(totalSeconds)}</div><div class="stat-label">Seconds on Earth</div></div>
    `;

    updateLiveTimers();
    if (tickTimer) clearInterval(tickTimer);
    tickTimer = setInterval(updateLiveTimers, 1000);

    // Build Safe Life Timeline
    const nextMilestoneDays = Math.ceil((totalDays + 1) / 5000) * 5000;
    const milestones = [
      { label: 'Born into the World', date: birthDate, done: true },
      { label: '1,000th Day on Earth', date: new Date(birthDate.getTime() + 1000 * 86400000), done: totalDays >= 1000 },
      { label: '5,000th Day on Earth', date: new Date(birthDate.getTime() + 5000 * 86400000), done: totalDays >= 5000 },
      { label: '10,000th Day on Earth', date: new Date(birthDate.getTime() + 10000 * 86400000), done: totalDays >= 10000 },
      { label: `Next Milestone: Day ${formatNum(nextMilestoneDays)}`, date: new Date(birthDate.getTime() + nextMilestoneDays * 86400000), done: false }
    ];

    const timelineEl = document.getElementById('timelineList');
    timelineEl.textContent = '';
    milestones.forEach((ms) => {
      const row = document.createElement('div');
      row.className = 'timeline-item';
      const left = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = ms.label;
      const dateSpan = document.createElement('div');
      dateSpan.style.fontSize = '11px';
      dateSpan.style.color = 'var(--muted)';
      dateSpan.textContent = ms.date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      left.appendChild(strong);
      left.appendChild(dateSpan);

      const badge = document.createElement('span');
      badge.className = `timeline-badge${ms.done ? ' done' : ''}`;
      badge.textContent = ms.done ? '✓ Achieved' : 'Upcoming';
      row.appendChild(left);
      row.appendChild(badge);
      timelineEl.appendChild(row);
    });

    document.getElementById('natureSummary').textContent =
      `${zodiac.nature} Ruled by ${zodiac.planet} (${zodiac.modality} ${zodiac.element}), your birth-time signature carries a ${getTimeAura(time)}.`;

    const seed = (day * 7 + month * 13 + (hh || 8) * 3) % 25;
    const traits = [
      ['Intuition', Math.min(98, (zodiac.element === 'Water' ? 84 : 66) + (seed % 14))],
      ['Creativity', Math.min(98, (zodiac.modality === 'Mutable' ? 82 : 68) + ((seed * 3) % 15))],
      ['Drive', Math.min(98, (zodiac.element === 'Fire' ? 86 : 64) + ((seed * 5) % 14))],
      ['Harmony', Math.min(98, (zodiac.element === 'Air' || zodiac.element === 'Earth' ? 80 : 67) + ((seed * 7) % 16))]
    ];
    document.getElementById('barsGrid').innerHTML = traits.map(([label, val]) => `
      <div class="bar-item">
        <div class="bar-head"><span>${label}</span><span>${val}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${val}%"></div></div>
      </div>
    `).join('');

    const luckyNums = `${lifePath}, ${((day + month) % 9) + 1}, ${((day * 3) % 31) + 1}`;
    document.getElementById('affinitiesGrid').innerHTML = `
      <div class="affinity-item"><div class="affinity-icon">${zodiac.birdEmoji}</div><div><div class="affinity-label">Favorite Spirit Bird</div><div class="affinity-val">${zodiac.bird}</div></div></div>
      <div class="affinity-item"><div class="affinity-icon"><span class="color-swatch" style="background:${zodiac.colorHex}"></span></div><div><div class="affinity-label">Signature Color</div><div class="affinity-val">${zodiac.colorName}</div></div></div>
      <div class="affinity-item"><div class="affinity-icon">🌸</div><div><div class="affinity-label">Favorite Flower</div><div class="affinity-val">${zodiac.flower}</div></div></div>
      <div class="affinity-item"><div class="affinity-icon">💎</div><div><div class="affinity-label">Power Gemstone</div><div class="affinity-val">${zodiac.gemstone}</div></div></div>
      <div class="affinity-item"><div class="affinity-icon">🏮</div><div><div class="affinity-label">Chinese Zodiac</div><div class="affinity-val">${chinese}</div></div></div>
      <div class="affinity-item"><div class="affinity-icon">✨</div><div><div class="affinity-label">Lucky Numbers &amp; Match</div><div class="affinity-val">${luckyNums} · ${zodiac.compat}</div></div></div>
    `;

    currentProfileExport = {
      name: cleanName || 'Traveler',
      zodiac: `${zodiac.symbol} ${zodiac.name}`,
      element: zodiac.element,
      age: `${years}y ${months}m ${days}d`,
      daysLived: formatNum(totalDays),
      bird: zodiac.bird,
      color: zodiac.colorName,
      colorHex: zodiac.colorHex,
      flower: zodiac.flower,
      gemstone: zodiac.gemstone,
      lifePath,
      chinese,
      nature: zodiac.nature
    };

    document.getElementById('copyCardBtn').textContent = '📋 Copy';
    document.getElementById('inputView').classList.add('hidden');
    document.getElementById('resultsView').classList.add('active');
  }

  document.getElementById('copyCardBtn').addEventListener('click', () => {
    if (!currentProfileExport) return;
    const p = currentProfileExport;
    const text = `${p.name} — ${p.zodiac} (${p.element}) | Age: ${p.age} (${p.daysLived} days) | Spirit Bird: ${p.bird} | Color: ${p.color} | Life Path: ${p.lifePath}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    document.getElementById('copyCardBtn').textContent = '✅ Copied';
    playChime(740, 0.14);
  });

  document.getElementById('exportTxtBtn').addEventListener('click', () => {
    if (!currentProfileExport) return;
    const p = currentProfileExport;
    const content = [
      `LIFE STATS & COSMIC PROFILE`,
      `===========================`,
      `Name: ${p.name}`,
      `Zodiac: ${p.zodiac} (${p.element})`,
      `Chinese Zodiac: ${p.chinese}`,
      `Life Path Number: ${p.lifePath}`,
      `Exact Age: ${p.age} (${p.daysLived} days lived)`,
      `Spirit Bird: ${p.bird}`,
      `Signature Color: ${p.color}`,
      `Favorite Flower: ${p.flower}`,
      `Power Gemstone: ${p.gemstone}`,
      ``,
      `Nature Summary:`,
      p.nature
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'life-stats'}-profile.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
    playChime(660, 0.14);
  });

  document.getElementById('downloadPngBtn').addEventListener('click', () => {
    if (!currentProfileExport) return;
    const p = currentProfileExport;
    const c = document.createElement('canvas');
    c.width = 900; c.height = 520;
    const cx = c.getContext('2d');
    cx.fillStyle = '#FBF4EA';
    cx.fillRect(0, 0, c.width, c.height);
    cx.fillStyle = '#FFFFFF';
    cx.fillRect(36, 36, c.width - 72, c.height - 72);
    cx.strokeStyle = '#E5E7EB';
    cx.lineWidth = 3;
    cx.strokeRect(36, 36, c.width - 72, c.height - 72);

    cx.fillStyle = p.colorHex;
    cx.fillRect(36, 36, c.width - 72, 16);

    cx.fillStyle = '#0F172A';
    cx.font = 'bold 34px Inter, sans-serif';
    cx.fillText(`${p.name} · ${p.zodiac}`, 72, 118);

    cx.fillStyle = '#64748B';
    cx.font = '20px Inter, sans-serif';
    cx.fillText(`${p.element} Sign · Life Path ${p.lifePath} · ${p.chinese}`, 72, 156);

    cx.fillStyle = '#1E293B';
    cx.font = 'bold 24px Inter, sans-serif';
    cx.fillText(`Age: ${p.age} (${p.daysLived} days on Earth)`, 72, 224);

    cx.font = '20px Inter, sans-serif';
    cx.fillText(`Spirit Bird: ${p.bird}`, 72, 282);
    cx.fillText(`Signature Color: ${p.color}`, 72, 320);
    cx.fillText(`Flower: ${p.flower} · Gemstone: ${p.gemstone}`, 72, 358);

    cx.fillStyle = '#475569';
    cx.font = '18px Inter, sans-serif';
    cx.fillText(p.nature.slice(0, 82), 72, 424);
    cx.fillText(p.nature.slice(82, 164), 72, 452);

    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = `life-stats-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'card'}.png`;
    a.click();
    playChime(784, 0.16);
  });

  document.getElementById('statsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('errorBanner');
    err.classList.remove('visible');

    const day = parseInt(dayInput.value, 10), month = parseInt(monthInput.value, 10), year = parseInt(yearInput.value, 10);
    const name = document.getElementById('nameInput').value, time = document.getElementById('timeInput').value, place = document.getElementById('placeInput').value.trim();

    if (!isValidCalendarDate(day, month, year)) {
      err.textContent = 'Please enter a valid past Date of Birth (DD / MM / YYYY, 1900–present).';
      err.classList.add('visible');
      return;
    }

    const entry = { name, day, month, year, time, place, savedAt: Date.now() };
    saveProfile(entry);
    playRevealChord();
    renderProfile(entry);
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    if (tickTimer) clearInterval(tickTimer);
    document.getElementById('resultsView').classList.remove('active');
    document.getElementById('inputView').classList.remove('hidden');
    playChime(440, 0.12);
  });

  document.getElementById('soundBtn').addEventListener('click', toggleSound);
  document.getElementById('modalSoundToggle').addEventListener('click', toggleSound);
  document.getElementById('themeSelect').addEventListener('change', (e) => {
    theme = e.target.value;
    document.body.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (err) {}
  });

  const signA = document.getElementById('signA'), signB = document.getElementById('signB');
  ZODIAC_DATA.forEach((z) => {
    signA.add(new Option(`${z.symbol} ${z.name}`, z.name));
    signB.add(new Option(`${z.symbol} ${z.name}`, z.name));
  });
  signA.value = 'Pisces'; signB.value = 'Scorpio';

  function updateCompat() {
    const a = ZODIAC_DATA.find((z) => z.name === signA.value);
    const b = ZODIAC_DATA.find((z) => z.name === signB.value);
    let score = 68;
    if (a.element === b.element) score = 93;
    else if ((a.element === 'Water' && b.element === 'Earth') || (a.element === 'Earth' && b.element === 'Water')) score = 88;
    else if ((a.element === 'Fire' && b.element === 'Air') || (a.element === 'Air' && b.element === 'Fire')) score = 89;
    else if (a.name === b.name) score = 85;
    const msg = score >= 88 ? 'Magnetic cosmic resonance — effortless understanding and shared rhythm.' : 'Dynamic spark — different instincts that balance each other when communicating openly.';
    const resEl = document.getElementById('compatResult');
    resEl.textContent = '';
    const pctDiv = document.createElement('div');
    pctDiv.style.cssText = 'font-size:28px;font-weight:800;color:var(--primary);';
    pctDiv.textContent = `${score}% Match`;
    const pairDiv = document.createElement('div');
    pairDiv.style.cssText = 'font-size:13px;font-weight:700;margin:4px 0;';
    pairDiv.textContent = `${a.symbol} ${a.name} (${a.element}) + ${b.symbol} ${b.name} (${b.element})`;
    const msgP = document.createElement('p');
    msgP.style.cssText = 'font-size:13px;color:var(--muted);';
    msgP.textContent = msg;
    resEl.appendChild(pctDiv);
    resEl.appendChild(pairDiv);
    resEl.appendChild(msgP);
  }
  signA.addEventListener('change', updateCompat);
  signB.addEventListener('change', updateCompat);

  const compatModal = document.getElementById('compatModal');
  const historyModal = document.getElementById('historyModal');
  const settingsModal = document.getElementById('settingsModal');

  document.getElementById('compatBtn').addEventListener('click', () => {
    signA.value = activeSignName;
    updateCompat();
    compatModal.classList.add('open');
  });
  document.getElementById('closeCompatBtn').addEventListener('click', () => compatModal.classList.remove('open'));

  function renderHistoryModal() {
    const list = loadProfiles(), container = document.getElementById('historyList');
    container.textContent = '';
    if (!list.length) {
      const empty = document.createElement('p');
      empty.style.cssText = 'color:var(--muted);font-size:14px;';
      empty.textContent = 'No saved profiles yet. Reveal a reading to save it automatically.';
      container.appendChild(empty);
      return;
    }
    list.forEach((p, idx) => {
      const z = getZodiac(p.day, p.month);
      const row = document.createElement('div');
      row.className = 'history-item';

      const main = document.createElement('div');
      main.className = 'history-main';
      const titleSpan = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = p.name || 'Traveler';
      titleSpan.appendChild(strong);
      titleSpan.appendChild(document.createTextNode(` · ${z.symbol} ${z.name}`));

      const dateSpan = document.createElement('span');
      dateSpan.style.cssText = 'font-size:12px;color:var(--muted);';
      dateSpan.textContent = `${String(p.day).padStart(2,'0')}/${String(p.month).padStart(2,'0')}/${p.year}`;
      main.appendChild(titleSpan);
      main.appendChild(dateSpan);
      main.addEventListener('click', () => {
        historyModal.classList.remove('open');
        playRevealChord();
        renderProfile(p);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'history-del';
      delBtn.setAttribute('aria-label', 'Delete profile');
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const updated = loadProfiles().filter((_, i) => i !== idx);
        writeProfiles(updated);
        renderHistoryModal();
      });

      row.appendChild(main);
      row.appendChild(delBtn);
      container.appendChild(row);
    });
  }

  document.getElementById('historyBtn').addEventListener('click', () => {
    renderHistoryModal();
    historyModal.classList.add('open');
  });

  document.getElementById('closeHistoryBtn').addEventListener('click', () => historyModal.classList.remove('open'));
  document.getElementById('settingsBtn').addEventListener('click', () => settingsModal.classList.add('open'));
  document.getElementById('closeSettingsBtn').addEventListener('click', () => settingsModal.classList.remove('open'));
  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    writeProfiles([]);
    settingsModal.classList.remove('open');
  });

  [compatModal, historyModal, settingsModal].forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
  });

  updateSoundUI();
  updateSavedCount();
})();
