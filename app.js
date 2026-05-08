/**
 * UNILORIN ADMISSION CHECKER — app.js
 * Aggregate = JAMB÷8 (50%) + O'Level (20%) + PostUTME/50×30 (30%)
 */

// =============================================
// POPULATE DROPDOWN
// =============================================
(function() {
  const select = document.getElementById('inp-dept');
  const groups = {};
  Object.entries(COURSES).forEach(([name, data]) => {
    if (!groups[data.faculty]) groups[data.faculty] = [];
    groups[data.faculty].push(name);
  });
  Object.keys(groups).sort().forEach(faculty => {
    const og = document.createElement('optgroup');
    og.label = '— ' + faculty + ' —';
    groups[faculty].sort().forEach(course => {
      const opt = document.createElement('option');
      opt.value = course; opt.textContent = course;
      og.appendChild(opt);
    });
    select.appendChild(og);
  });
})();

// =============================================
// CATEGORY TOGGLE
// =============================================
let category = null;
function setCategory(val) {
  category = val;
  ['merit','catch','elds'].forEach(id => document.getElementById('btn-'+id).classList.remove('active'));
  const map = { merit:'merit', catchment:'catch', elds:'elds' };
  document.getElementById('btn-'+map[val]).classList.add('active');
  document.getElementById('err-cat').classList.remove('show');
}

// =============================================
// LOAD O'LEVEL SUBJECTS
// =============================================
function loadOLevel() {
  const course = document.getElementById('inp-dept').value;
  const container = document.getElementById('olevel-container');
  if (!course) {
    container.innerHTML = '<div class="olevel-placeholder"><span>📚</span><p>Select a department above to load required O\'Level subjects.</p></div>';
    return;
  }
  const subjects = COURSES[course].subjects;
  const grades = ['A1','B2','B3','C4','C5','C6','D7','E8','F9'];
  let html = '<div class="olevel-grid">';
  subjects.forEach((subj, i) => {
    html += `<div class="olevel-subject"><label>${subj}</label><select id="olevel-${i}"><option value="">Grade</option>${grades.map(g=>`<option value="${g}">${g}</option>`).join('')}</select></div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

// =============================================
// O'LEVEL POINTS (max 20)
// =============================================
function getOLevelPoints() {
  let total = 0;
  for (let i = 0; i < 5; i++) {
    const sel = document.getElementById('olevel-' + i);
    if (sel && sel.value) total += GRADE_POINTS[sel.value] || 0;
  }
  return total;
}

// =============================================
// VALIDATE
// =============================================
function validate() {
  let valid = true;
  ['err-name','err-utme','err-utme-low','err-cat','err-dept'].forEach(id =>
    document.getElementById(id).classList.remove('show'));
  const name    = document.getElementById('inp-name').value.trim();
  const utmeVal = document.getElementById('inp-utme').value;
  const utme    = parseFloat(utmeVal);
  const dept    = document.getElementById('inp-dept').value;
  if (!name)   { document.getElementById('err-name').classList.add('show'); valid = false; }
  if (utmeVal === '' || isNaN(utme) || utme < 0 || utme > 400) {
    document.getElementById('err-utme').classList.add('show'); valid = false;
  } else if (utme < 180) {
    document.getElementById('err-utme-low').classList.add('show'); valid = false;
  }
  if (!category) { document.getElementById('err-cat').classList.add('show'); valid = false; }
  if (!dept)     { document.getElementById('err-dept').classList.add('show'); valid = false; }
  return valid;
}

// =============================================
// ADVICE ENGINE
// =============================================
function getAdvice(name, requiredPostUTME, impossible, alreadyMet, tier, cat) {
  const firstName = name.split(' ')[0];
  const tierData  = TIERS[tier];
  const catLabel  = CATEGORY_LABELS[cat];
  const catNote   = cat === 'catchment' ? ' As a catchment candidate, you have a slight advantage in the admission list.' : cat === 'elds' ? ' As an ELDS candidate, you benefit from additional consideration in the admission process.' : '';

  if (impossible) return {
    verdict:'bad', icon:'❌',
    message:`${firstName}, even a perfect Post-UTME (50/50) won't get you to the competitive threshold for this course. Your JAMB score is the limiting factor here.`,
    plan:'plan-rethink', planTitle:'🔄 You Need a Plan B',
    planText:`This course is out of reach with your current JAMB score for the ${catLabel} category. Consider a course with a lower competitive threshold, or aim for a stronger JAMB score next session. HAK-NIM can help you identify your best options.`
  };
  if (alreadyMet) return {
    verdict:'good', icon:'🎉',
    message:`${firstName}, your JAMB + O'Level alone already hits the competitive threshold for this course! Any decent Post-UTME score cements your admission.${catNote}`,
    plan:'plan-go', planTitle:'✅ You\'re in Great Shape',
    planText:`Prepare well for Post-UTME to be safe — don't assume you're automatically in. Score as high as possible to put yourself comfortably ahead of other candidates.`
  };
  if (requiredPostUTME <= 20) return {
    verdict:'good', icon:'✅',
    message:`${firstName}, you need just ${requiredPostUTME.toFixed(1)}/50 in Post-UTME. That's a very low bar — great position to be in.${catNote}`,
    plan:'plan-go', planTitle:'✅ Looking Great — Stay Prepared',
    planText:`Your JAMB and O'Level are doing the heavy lifting. Don't take Post-UTME lightly though — study past questions and aim for as high as possible to be completely safe.`
  };
  if (requiredPostUTME <= 32) return {
    verdict:'warn', icon:'⚡',
    message:`${firstName}, you need ${requiredPostUTME.toFixed(1)}/50 in Post-UTME. That's a moderate target — achievable with solid preparation.${catNote}`,
    plan:'plan-go', planTitle:'📚 Prep Hard — You Can Do This',
    planText:`This is within reach. Work through UNILORIN Post-UTME past questions consistently. Identify your weak subjects and spend more time on them. Also identify a backup course just in case.`
  };
  if (requiredPostUTME <= 42) return {
    verdict:'warn', icon:'🔥',
    message:`${firstName}, you need ${requiredPostUTME.toFixed(1)}/50 in Post-UTME. That's a high score — serious preparation required.${catNote}`,
    plan:'plan-caution', planTitle:'⚡ High Target — Also Build a Plan B',
    planText:`This is challenging but not impossible. You need to be in the top tier of Post-UTME performers. We strongly recommend identifying an alternative course as a backup. Don't leave your future to just one plan.`
  };
  return {
    verdict:'bad', icon:'⚠️',
    message:`${firstName}, you need ${requiredPostUTME.toFixed(1)}/50 in Post-UTME. That's near-perfect — a very steep climb.${catNote}`,
    plan:'plan-rethink', planTitle:'⚠️ Seriously Consider a Plan B',
    planText:`Scoring above 42/50 in Post-UTME is extremely rare. While not impossible, it's a very risky position. We strongly advise having a solid backup course or institution ready. HAK-NIM can help you map out alternatives.`
  };
}

// =============================================
// CALCULATE
// =============================================
function calculate() {
  if (!validate()) return;

  const name      = document.getElementById('inp-name').value.trim();
  const utme      = parseFloat(document.getElementById('inp-utme').value);
  const dept      = document.getElementById('inp-dept').value;
  const data      = COURSES[dept];
  const cat       = category;
  const tierData  = TIERS[data.tier];

  const jambPts   = utme / 8;
  const oLevelPts = getOLevelPoints();
  const currentAgg = jambPts + oLevelPts;

  // How much Post-UTME contributes needed: aggTarget - currentAgg
  const neededFromPUTME = tierData.aggTarget - currentAgg;
  // Post-UTME score needed = neededFromPUTME / 0.6 (since postutme/50*30 = postutme*0.6)
  const requiredPostUTME = neededFromPUTME / 0.6;
  const impossible  = requiredPostUTME > 50;
  const alreadyMet  = requiredPostUTME <= 0;

  const putmeDisplay = impossible ? '> 50 (not achievable)' : alreadyMet ? '0 — already met ✓' : requiredPostUTME.toFixed(1) + ' / 50';
  const putmeContrib = impossible ? null : alreadyMet ? 0 : (requiredPostUTME / 50) * 30;
  const projectedAgg = impossible ? null : currentAgg + (alreadyMet ? 0 : putmeContrib);

  const advice   = getAdvice(name, requiredPostUTME, impossible, alreadyMet, data.tier, cat);
  const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const catColors = { merit:'#1d4ed8', catchment:'#15803d', elds:'#b45309' };
  const catBgs    = { merit:'#dbeafe',  catchment:'#dcfce7',  elds:'#fef3c7' };

  // Alt courses (same or lower tier)
  const alts = Object.entries(COURSES)
    .filter(([n]) => n !== dept)
    .filter(([,d]) => d.tier <= data.tier)
    .filter(([,d]) => d.tier >= data.tier - 1)
    .sort((a,b) => a[1].tier - b[1].tier)
    .slice(0,5);

  let html = '';

  // Header
  html += `
    <div class="result-header">
      <div class="result-avatar">${initials}</div>
      <div style="flex:1">
        <div class="result-name">${name}</div>
        <div class="result-dept">${dept} · ${data.faculty}</div>
      </div>
      <div style="text-align:right">
        <span class="diff-badge" style="background:${tierData.bg};color:${tierData.color}">${tierData.label}</span>
        <div style="margin-top:4px"><span class="cat-badge ${cat}">${CATEGORY_LABELS[cat]}</span></div>
      </div>
    </div>`;

  // Heads up
  html += `
    <div class="heads-up">
      <strong>Heads up</strong> — ${data.tier >= 4 ? 'This is one of the most competitive courses at UNILORIN.' : data.tier === 3 ? 'This is a competitive course at UNILORIN.' : 'This course has a moderate demand at UNILORIN.'}
      Minimum JAMB required: <strong>${tierData.minJamb}</strong>. Your JAMB: <strong>${utme}</strong> ${utme < tierData.minJamb ? '⚠️ Below minimum!' : '✓'}.
    </div>`;

  // Stat grid
  html += `
    <div class="stat-grid">
      <div class="stat-box highlight">
        <div class="stat-val">${jambPts.toFixed(2)}</div>
        <div class="stat-lbl">JAMB pts (÷8)</div>
      </div>
      <div class="stat-box orange-box">
        <div class="stat-val">${oLevelPts.toFixed(2)}</div>
        <div class="stat-lbl">O'Level pts</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${currentAgg.toFixed(2)}</div>
        <div class="stat-lbl">Current agg.</div>
      </div>
      <div class="stat-box" style="background:${tierData.bg};border:1.5px solid ${tierData.color}40">
        <div class="stat-val" style="color:${tierData.color}">${tierData.aggTarget}</div>
        <div class="stat-lbl">Target agg.</div>
      </div>
    </div>`;

  // Breakdown
  html += `
    <div class="breakdown">
      <div class="breakdown-row"><span class="k">JAMB (${utme} ÷ 8)</span><span class="v">${jambPts.toFixed(3)}</span></div>
      <div class="breakdown-row"><span class="k">O'Level Points</span><span class="v">${oLevelPts.toFixed(2)} / 20</span></div>
      <div class="breakdown-row"><span class="k">Current Aggregate (before Post-UTME)</span><span class="v">${currentAgg.toFixed(3)}</span></div>
      <div class="breakdown-row"><span class="k">Post-UTME Score Needed (out of 50)</span><span class="v">${putmeDisplay}</span></div>
      <div class="breakdown-row total-row"><span class="k">Projected Final Aggregate</span><span class="v">${impossible ? '—' : projectedAgg.toFixed(3) + ' / 100'}</span></div>
    </div>`;

  // Target box
  if (!impossible && !alreadyMet) {
    html += `
    <div class="target-box">
      <div class="target-label">Admission Estimate · Post-UTME Score Needed</div>
      <div class="target-score">${requiredPostUTME.toFixed(1)}<span style="font-size:18px;color:rgba(255,255,255,0.4)"> / 50</span></div>
      <div class="target-sub">${advice.message}</div>
      <div class="target-warn">⚠ Post-UTME at UNILORIN is scored out of 50, not 100</div>
    </div>`;
  } else if (alreadyMet) {
    html += `
    <div class="target-box">
      <div class="target-label">Admission Estimate</div>
      <div style="font-size:14px;color:rgba(255,255,255,0.85);margin-bottom:8px">${advice.message}</div>
      <div class="target-warn">⚠ Still sit and score well in Post-UTME — it is compulsory</div>
    </div>`;
  }

  // Verdict
  html += `<div class="verdict ${advice.verdict}">${advice.icon} ${advice.message}</div>`;

  // Plan
  html += `
    <div class="plan-box ${advice.plan}">
      <div class="plan-title">${advice.planTitle}</div>
      <div>${advice.planText}</div>
    </div>`;

  // Reminder
  html += `<div class="min-reminder">⚠️ <strong>Note:</strong> UNILORIN does not publish exact departmental cut-offs. The target aggregate shown is based on course competitiveness tier and historical admission trends — not an official figure. Always confirm on <strong>unilorin.edu.ng</strong>.</div>`;

  // Alts
  if (alts.length > 0 && data.tier >= 3) {
    html += `<div class="alts-title">Similar / Easier Courses</div>`;
    alts.forEach(([n, d]) => {
      const t = TIERS[d.tier];
      html += `<div class="alt-item"><span class="alt-name">${n}</span><span class="alt-tier" style="background:${t.bg};color:${t.color}">${t.label}</span></div>`;
    });
  }

  // Actions
  html += `
    <div class="action-row">
      <button class="btn-download" onclick="downloadResult()">📥 Download Result (JPEG)</button>
      <button class="btn-reset" onclick="resetResult()">↩ Check Another</button>
    </div>`;

  window._lastResult = { name, utme, jambPts, oLevelPts, currentAgg, dept, faculty:data.faculty, cat, tierData, requiredPostUTME, projectedAgg, putmeDisplay, impossible, alreadyMet, advice, catColors, catBgs };

  document.getElementById('result-empty').style.display = 'none';
  const out = document.getElementById('result-output');
  out.style.display = 'block';
  out.innerHTML = html;
  if (window.innerWidth <= 720) {
    document.getElementById('result-card').scrollIntoView({ behavior:'smooth', block:'start' });
  }
}

// =============================================
// DOWNLOAD
// =============================================
function downloadResult() {
  const r = window._lastResult;
  if (!r) return;
  const card = document.createElement('div');
  card.style.cssText = 'position:fixed;left:-9999px;top:0;width:760px;background:#fff;padding:40px;font-family:DM Sans,sans-serif';
  card.innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:20px;border-bottom:2px solid #F47C20">
      <div style="background:#1B2057;width:56px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:serif;color:#fff;font-size:22px;flex-shrink:0">${r.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>
      <div style="flex:1"><div style="font-weight:700;font-size:18px;color:#111">${r.name}</div><div style="font-size:12px;color:#6b7280">${r.dept} · ${r.faculty}</div></div>
      <div style="text-align:right">
        <div style="background:${r.tierData.bg};color:${r.tierData.color};font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;text-transform:uppercase;letter-spacing:0.05em">${r.tierData.label}</div>
        <div style="margin-top:4px;background:${r.catBgs[r.cat]};color:${r.catColors[r.cat]};font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;display:inline-block;text-transform:uppercase">${CATEGORY_LABELS[r.cat]}</div>
      </div>
    </div>
    <div style="background:#1B2057;border-radius:16px;padding:28px;text-align:center;margin-bottom:20px">
      <div style="font-size:10px;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Post-UTME Score Needed (out of 50)</div>
      <div style="font-family:serif;font-size:68px;color:#F47C20;line-height:1">${r.impossible?'—':r.alreadyMet?'✓':r.requiredPostUTME.toFixed(1)}<span style="font-size:24px;color:rgba(255,255,255,0.3)"> / 50</span></div>
      <div style="font-size:12px;color:rgba(255,255,255,0.55);margin-top:8px">${r.advice.message}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:12px;margin-bottom:20px">
      ${[{v:r.jambPts.toFixed(2),l:'JAMB pts (÷8)',bg:'#e8eaf6',c:'#1B2057'},{v:r.oLevelPts.toFixed(2),l:"O'Level pts",bg:'#FEF0E4',c:'#c9640f'},{v:r.currentAgg.toFixed(2),l:'Current Agg.',bg:'#f3f4f6',c:'#111'},{v:r.projectedAgg?r.projectedAgg.toFixed(2):'—',l:'Projected Agg.',bg:r.tierData.bg,c:r.tierData.color}]
        .map(s=>`<div style="background:${s.bg};border-radius:10px;padding:14px;text-align:center"><div style="font-family:serif;font-size:24px;color:${s.c}">${s.v}</div><div style="font-size:9px;color:#6b7280;text-transform:uppercase;letter-spacing:0.04em;margin-top:4px">${s.l}</div></div>`).join('')}
    </div>
    <div style="background:${r.advice.plan==='plan-go'?'#f0fdf4':r.advice.plan==='plan-caution'?'#fffbeb':'#fef2f2'};border-radius:10px;padding:14px;margin-bottom:20px;font-size:12px;color:#374151;line-height:1.6">
      <strong>${r.advice.planTitle}</strong><br>${r.advice.planText}
    </div>
    <div style="font-size:10px;color:#9ca3af;background:#f9fafb;border-radius:8px;padding:10px;margin-bottom:20px">
      ℹ UNILORIN does not publish departmental cut-offs. Target aggregate is based on course competitiveness tier and historical trends.
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid #e5e7eb">
      <div><div style="font-family:serif;font-size:16px;color:#F47C20">HAK-NIM Educational Consult</div><div style="font-size:10px;color:#9ca3af">chat.whatsapp.com/G4pBabkRtpiF16NF82fCIJ</div></div>
      <div style="text-align:right;font-size:10px;color:#9ca3af">${new Date().toLocaleDateString('en-NG',{day:'numeric',month:'long',year:'numeric'})}<br>UNILORIN Admission Checker 2025/2026</div>
    </div>`;
  document.body.appendChild(card);
  html2canvas(card, { scale:2, useCORS:true, backgroundColor:'#ffffff' }).then(canvas => {
    const link = document.createElement('a');
    link.download = `HAKNIM_${r.name.replace(/\s+/g,'_')}_UNILORIN_Result.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
    document.body.removeChild(card);
  });
}

// =============================================
// RESET
// =============================================
function resetResult() {
  document.getElementById('result-output').style.display = 'none';
  document.getElementById('result-empty').style.display = 'block';
  document.getElementById('inp-dept').value = '';
  loadOLevel();
  if (window.innerWidth <= 720) {
    document.getElementById('form-card').scrollIntoView({ behavior:'smooth', block:'start' });
  }
}

// O'Level loads on dept change
document.getElementById('inp-dept').addEventListener('change', loadOLevel);
