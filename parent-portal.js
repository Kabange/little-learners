// ===== Parent Access Portal (18+ Verified) =====
// Provides unrestricted access to ALL content, coaching instructions for mastery,
// student follow-up scheduling, progress & challenge flagging, and parent notes.

let parentTab = 'coaching'; // 'coaching' | 'schedule' | 'progress' | 'access'

function isParentVerified() {
  return !!(state && state.parentSession && state.parentSession.age >= 18 && state.parentSession.id);
}

const MASTERY_PLAYBOOKS = [
  {
    icon: '🔢', title: 'Math & Age 12+ Algebra Mastery',
    goal: 'Build visual number intuition before memorizing formulas.',
    steps: [
      'Start on Easy to lock in confidence, then move to Medium after 85%+ accuracy twice.',
      'Use visual tools first: Number Bonds, Ten-Frames, Base-10 blocks, Arrays & Division Baskets.',
      'For Age 12+ Algebra & Analysis, cover the final answer and walk through each step out loud ("What happens to both sides?").',
      'Ask the Teach-Back Question: "Can you explain why your method worked using a real-life example?"',
      'Only jump to Difficult when they can explain two Medium problems calmly without guessing.'
    ]
  },
  {
    icon: '🔬', title: 'Science Disciplines Mastery (1,200 Lessons)',
    goal: 'Turn facts into curiosity, observation, and real-world experiments.',
    steps: [
      'Browse 5–10 lessons together in Biology, Chemistry, Physics, Astronomy, Earth Science, or Robotics.',
      'Pause on one kitchen/backyard connection each day (e.g., boiling water = Chemistry, bike brakes = Physics friction).',
      'Use "Quiz: This Page" right after reading to reinforce memory while fresh.',
      'Encourage "Why?" predictions BEFORE revealing the quiz answer — wrong predictions actually boost memory!',
      'Have your child keep a 3-sentence "Discovery Journal" once a week.'
    ]
  },
  {
    icon: '📖', title: 'Reading Comprehension Mastery',
    goal: 'Move from sounding out words to fluent, thoughtful understanding.',
    steps: [
      'Have younger learners tap Read Aloud first, then re-read the story aloud together.',
      'For Grades 3–6 passages, ask 3 questions: Who changed? What caused the problem? What clue proved your answer?',
      'Build sight-word speed with 5 flashcards a day rather than long cram sessions.',
      'Keep reading joyful: celebrate effort on unfamiliar vocabulary using context clues.'
    ]
  },
  {
    icon: '🌍', title: 'Languages Mastery (FR · ES · IT · DE)',
    goal: 'Build natural ear, pronunciation confidence, and daily speaking habit.',
    steps: [
      'Always play Slow mode (🐢) first, then Normal speed, and say each word aloud 3 times together.',
      'Use 2 real words at the dinner table every day ("Merci!", "Por favor", "Grazie!", "Danke!").',
      'Try Type-Your-Answer mode once flashcards feel comfortable to lock in spelling.',
      'Install Microsoft Edge Natural or OS language voice packs for authentic native accents.'
    ]
  },
];

function parentGateView() {
  return `${topbar('🔒 Parent Access (18+)', 'profiles')}
    <div class="card parent-gate">
      <div class="big-emoji">👨‍👩‍👧</div>
      <h2>Parent Identification Required</h2>
      <p class="subtitle">Parents &amp; guardians aged <b>18+</b> unlock unrestricted access to all grades, answer keys, step-by-step demonstrations, mastery coaching guides, follow-up scheduling, and progress tracking.</p>
      <form class="form" id="parent-login-form">
        <label>First Name or Login ID
          <input id="p-id" name="pid" required maxlength="40" placeholder="e.g., Sarah or parent-101" autocomplete="username">
        </label>
        <label>Age (must be 18 or older)
          <input id="p-age" name="page" type="number" min="1" max="120" required placeholder="e.g., 35">
        </label>
        <div id="p-gate-err" class="tryagain" style="min-height:1.4em"></div>
        <div class="row">
          <button type="submit" class="btn primary">Verify &amp; Unlock Parent Portal 🔓</button>
          <button type="button" class="btn" data-act="back" data-arg="profiles">Cancel</button>
        </div>
      </form>
    </div>`;
}

function parentPortalView() {
  if (!isParentVerified()) return parentGateView();
  const sess = state.parentSession;
  const followUps = state.followUps || [];
  const upcoming = followUps.filter(f => !f.done).length;

  return `${topbar('👨‍👩‍👧 Parent Portal (Full Access)', 'profiles')}
    <div class="card parent-bar">
      <div>
        <b>Signed in as:</b> ${esc(sess.id)} (Age ${sess.age}) · <span class="badge-ok">18+ Unrestricted Access</span>
      </div>
      <div class="row" style="margin-top:0">
        <button class="btn" data-act="parentLaunchAll">🚀 Browse All Content</button>
        <button class="btn danger" data-act="parentLogout">Lock / Sign Out 🔒</button>
      </div>
    </div>

    <div class="grade-filter">
      <button class="gf-btn ${parentTab === 'coaching' ? 'active' : ''}" data-act="ptab" data-arg="coaching">🎓 Mastery Coaching Guide</button>
      <button class="gf-btn ${parentTab === 'schedule' ? 'active' : ''}" data-act="ptab" data-arg="schedule">📅 Schedule Follow-Ups (${upcoming})</button>
      <button class="gf-btn ${parentTab === 'progress' ? 'active' : ''}" data-act="ptab" data-arg="progress">📊 Progress &amp; Challenges</button>
      <button class="gf-btn ${parentTab === 'access' ? 'active' : ''}" data-act="ptab" data-arg="access">🔓 All Content Jump</button>
    </div>

    ${parentTab === 'coaching' ? renderParentCoaching()
      : parentTab === 'schedule' ? renderParentSchedule()
      : parentTab === 'progress' ? renderParentProgress()
      : renderParentAllAccess()}`;
}

function renderParentCoaching() {
  return `<div class="card">
      <h2>🌟 The 4-Step Mastery Formula</h2>
      <p><b>1. Understand Why</b> (read the concept box together) → <b>2. Practice Visually</b> (Easy → Medium) → <b>3. Teach Back</b> (child explains it to you) → <b>4. Timed Recall</b> (Difficult + Type-Your-Answer).</p>
      <p class="caption">Promote to the next level when your child scores <b>85%+ twice</b> cleanly. Drop back down gently without pressure if they feel frustrated.</p>
    </div>
    <div class="guide-list">${MASTERY_PLAYBOOKS.map(pb => `
      <div class="card concept-card">
        <div class="concept-head"><span class="concept-icon">${pb.icon}</span><h3>${esc(pb.title)}</h3></div>
        <p style="margin:0 0 8px"><b>Goal:</b> ${esc(pb.goal)}</p>
        <ol class="step-demo">${pb.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>`).join('')}</div>`;
}

function renderParentSchedule() {
  const kids = state.profiles || [];
  const items = (state.followUps || []).slice().sort((a, b) => (a.done - b.done) || String(a.date).localeCompare(String(b.date)));
  const kidOpts = kids.length
    ? kids.map(k => `<option value="${esc(k.name)}">${k.avatar} ${esc(k.name)} (Age ${k.age})</option>`).join('')
    : '<option value="Student">My Student</option>';

  return `<div class="card">
      <h2>📅 Schedule a Student Follow-Up</h2>
      <form class="form sched-form" id="sched-form">
        <div class="sched-grid">
          <label>Student <select name="student">${kidOpts}</select></label>
          <label>Category / Lesson
            <select name="subject">
              <option>Math — Visual / Bonds / Tables</option>
              <option>Math — Age 12+ Algebra &amp; Analysis</option>
              <option>Science — Biology</option>
              <option>Science — Chemistry</option>
              <option>Science — Physics</option>
              <option>Science — Astronomy</option>
              <option>Science — Earth Science</option>
              <option>Science — Robotics</option>
              <option>Reading — Comprehension &amp; Stories</option>
              <option>Languages — FR / ES / IT / DE</option>
            </select>
          </label>
          <label>Target Level
            <select name="level">
              <option>🌱 Easy</option>
              <option selected>🌿 Medium</option>
              <option>🔥 Difficult</option>
            </select>
          </label>
          <label>Follow-Up Date <input type="date" name="date" required value="${new Date(Date.now() + 86400000).toISOString().slice(0, 10)}"></label>
        </div>
        <label>Focus Goal / Challenge to Review
          <input name="note" maxlength="140" placeholder="e.g., Practice 2-step equations &amp; regrouping subtraction">
        </label>
        <div class="row"><button type="submit" class="btn primary">Add Follow-Up ✅</button></div>
      </form>
    </div>
    <div class="card">
      <h2>🗂️ Scheduled Follow-Ups (${items.length})</h2>
      ${items.length ? `<div class="sched-list">${items.map(f => `
        <div class="sched-item ${f.done ? 'done' : ''}">
          <div>
            <div class="sched-title">${f.done ? '✅' : '🕒'} <b>${esc(f.student)}</b> — ${esc(f.subject)} <span class="g-badge" style="position:static">${esc(f.level)}</span></div>
            <div class="caption">📅 ${esc(f.date)}${f.note ? ` · ${esc(f.note)}` : ''}</div>
          </div>
          <div class="sched-btns">
            <button class="btn" data-act="toggleFollow" data-arg="${f.id}">${f.done ? 'Undo' : 'Done ✅'}</button>
            <button class="btn danger" data-act="delFollow" data-arg="${f.id}">✕</button>
          </div>
        </div>`).join('')}</div>` : '<p class="caption">No follow-ups scheduled yet. Add one above to track check-ins!</p>'}
    </div>`;
}

function renderParentProgress() {
  const kids = state.profiles || [];
  if (!kids.length) return `<div class="card"><p>No student profiles created yet. Go to <b>Profiles</b> and click <b>Add Learner</b> first!</p></div>`;

  return kids.map(p => {
    const entries = Object.entries(p.stats || {});
    const weak = entries.filter(([_, s]) => s.total >= 2 && (s.right / s.total) < 0.7);
    const doneEx = p.doneEx ? Object.keys(p.doneEx).length : 0;
    const notes = (state.parentNotes && state.parentNotes[p.id]) || [];

    return `<div class="card">
      <div class="disc-item-head" style="margin-bottom:8px">
        <span style="font-size:2rem">${p.avatar}</span>
        <div><h2 style="margin:0">${esc(p.name)} (Age ${p.age})</h2><div class="caption">⭐ ${p.stars || 0} stars · 🏅 ${(p.stickers || []).length} stickers · 📚 Math Bank: ${doneEx}/${TOTAL_BANK_EXERCISES}</div></div>
      </div>

      ${weak.length ? `<div class="challenge-alert">
        <b>⚠️ Areas Needing Attention (${weak.length}):</b>
        <ul>${weak.map(([k, s]) => `<li><b>${esc(prettyKey(k))}</b> — ${s.right}/${s.total} (${Math.round(100 * s.right / s.total)}%) · <i>Tip: switch to Easy/Medium and review the Concept Box together.</i></li>`).join('')}</ul>
      </div>` : `<p class="voice-status ok" style="text-align:left">🎉 No major challenges flagged yet! Keep up steady practice.</p>`}

      ${entries.length ? `<table class="stats"><tr><th>Activity</th><th>Correct</th><th>Accuracy</th><th>Status</th></tr>
        ${entries.map(([k, s]) => {
          const pct = Math.round(100 * s.right / s.total);
          const status = pct >= 85 ? '🏆 Mastered' : pct >= 70 ? '🌿 Progressing' : '⚠️ Needs Help';
          return `<tr><td>${esc(prettyKey(k))}</td><td>${s.right}/${s.total}</td><td>${pct}%</td><td>${status}</td></tr>`;
        }).join('')}</table>` : '<p class="caption">No quiz scores recorded yet for this learner.</p>'}

      <form class="typed-row parent-note-form" data-kid="${p.id}" style="margin-top:14px;max-width:none">
        <input name="pnote" placeholder="Log observed difficulty, win, or challenge for ${esc(p.name)}…">
        <button type="submit" class="btn primary">Save Note</button>
      </form>
      ${notes.length ? `<ul class="pnote-list">${notes.map((n, i) => `<li><span>📝 <b>${esc(n.date)}:</b> ${esc(n.text)}</span><button class="del-note" data-act="delPNote" data-arg="${p.id}:${i}">✕</button></li>`).join('')}</ul>` : ''}
    </div>`;
  }).join('');
}

function renderParentAllAccess() {
  return `<div class="card">
    <h2>🔓 Unrestricted Full Access (All Grades, Levels &amp; Solutions)</h2>
    <p class="caption">As a verified 18+ parent, you can open every single section directly — including Age 12+ Algebra &amp; Analysis, Medium/Difficult tiers, all 1,200 Science lessons, and Reading/Languages.</p>
    <div class="grid" style="margin-top:12px">
      <button class="topic" data-act="parentJump" data-arg="mathTopics:age12"><span class="big">🎓</span>Age 12+ Algebra &amp; Analysis<small>Step-by-step solutions</small></button>
      <button class="topic" data-act="parentJump" data-arg="multTable:all"><span class="big">🧮</span>×100 &amp; ÷300 Tables<small>Full range unlocked</small></button>
      <button class="topic" data-act="parentJump" data-arg="scienceTopics:all"><span class="big">🏛️</span>6 Science Disciplines<small>1,200 lessons + quizzes</small></button>
      <button class="topic" data-act="parentJump" data-arg="readingTopics:all"><span class="big">📖</span>Reading (G1–6)<small>12 full stories &amp; quizzes</small></button>
      <button class="topic" data-act="parentJump" data-arg="langPick:all"><span class="big">🌍</span>Languages (FR/ES/IT/DE)<small>408 words &amp; phrases</small></button>
      <button class="topic" data-act="parentJump" data-arg="conceptsView:math"><span class="big">💡</span>All 51 Concept Guides<small>Real-life examples</small></button>
    </div>
  </div>`;
}

function bindParentForms() {
  const login = document.getElementById('parent-login-form');
  if (login) {
    login.onsubmit = e => {
      e.preventDefault();
      const pid = login.pid.value.trim();
      const age = Number(login.page.value);
      const err = document.getElementById('p-gate-err');
      if (!pid) { err.textContent = 'Please enter your First Name or Login ID.'; return; }
      if (!Number.isFinite(age) || age < 18) {
        err.textContent = 'Access denied: Parent/Guardian must be 18 years old or older for unrestricted access.';
        return;
      }
      state.parentSession = { id: pid, age, loggedInAt: new Date().toISOString() };
      save();
      go('parentPortal');
    };
  }
  const sched = document.getElementById('sched-form');
  if (sched) {
    sched.onsubmit = e => {
      e.preventDefault();
      state.followUps = state.followUps || [];
      state.followUps.push({
        id: 'fu-' + Date.now(),
        student: sched.student.value,
        subject: sched.subject.value,
        level: sched.level.value,
        date: sched.date.value,
        note: sched.note.value.trim(),
        done: false
      });
      save();
      render();
    };
  }
  document.querySelectorAll('.parent-note-form').forEach(f => {
    f.onsubmit = e => {
      e.preventDefault();
      const txt = f.pnote.value.trim();
      if (!txt) return;
      const kidId = f.dataset.kid;
      state.parentNotes = state.parentNotes || {};
      state.parentNotes[kidId] = state.parentNotes[kidId] || [];
      state.parentNotes[kidId].unshift({ date: new Date().toISOString().slice(0, 10), text: txt });
      save();
      render();
    };
  });
}
