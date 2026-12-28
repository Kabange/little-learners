// ===== Interactive Classroom Flip Card System =====
// Smooth 3D CSS click-to-flip cards giving FULL classroom-depth details on the back:
//  - Front: Icon, Category badge, Title, short hook & "Click to flip for full lesson →"
//  - Back: Detailed explanation, Why it matters in real life, Multiple concrete examples,
//          Key facts/rules/conjugation table, Common mistake tip, Classroom discussion question,
//          and a Read-Aloud button (auto-matched to the active guide & selected UI language!).

function renderFlipCard({
  id,
  icon = '📘',
  badge = '',
  title,
  hook = '',
  accent = '#4f46e5',
  explanation = '',
  whyItMatters = '',
  examples = [],
  tableHtml = '',
  commonMistake = '',
  discussionPrompt = '',
  audioText = '',
  audioLang = '',
}) {
  const safeId = esc(id || ('fc-' + Math.random().toString(36).slice(2, 8)));
  const exList = examples.filter(Boolean);
  const spText = audioText || `${title}. ${explanation} ${exList[0] || ''}`;
  const spLang = audioLang || ((typeof I18n !== 'undefined') ? I18n.speechLang() : 'en-US');

  return `<div class="fcard" id="${safeId}" data-fcard="1" tabindex="0" role="button" aria-expanded="false" aria-label="${esc(title)} — Click to flip for full lesson details" style="--fc-accent:${accent}">
    <div class="fcard-front">
      <div class="fcard-head">
        <span class="fcard-ico">${icon}</span>
        ${badge ? `<span class="fcard-badge">${esc(badge)}</span>` : ''}
      </div>
      <h3 class="fcard-title">${esc(title)}</h3>
      ${hook ? `<p class="fcard-hook">${esc(hook)}</p>` : ''}
      <div class="fcard-cta">🔄 Click to flip for full classroom lesson &amp; examples →</div>
    </div>
    <div class="fcard-back">
      <div class="fcard-back-head">
        <span class="fcard-back-title">${icon} ${esc(title)}</span>
        <div class="fcard-back-btns">
          <button type="button" class="fcard-say" data-fc-say="${esc(spText)}" data-fc-lang="${esc(spLang)}" title="Read lesson aloud">🔊 Read</button>
          <button type="button" class="fcard-flip-btn" data-fc-close="1" title="Flip back">↩ Flip Back</button>
        </div>
      </div>
      ${explanation ? `<div class="fc-sec"><div class="fc-lbl">📖 Detailed Explanation</div><p>${esc(explanation)}</p></div>` : ''}
      ${whyItMatters ? `<div class="fc-sec"><div class="fc-lbl">🌟 Why It Matters (Real-World Benefit)</div><p>${esc(whyItMatters)}</p></div>` : ''}
      ${tableHtml ? `<div class="fc-sec">${tableHtml}</div>` : ''}
      ${exList.length ? `<div class="fc-sec"><div class="fc-lbl">🧩 Concrete Examples (${exList.length})</div><ul class="fc-list">${exList.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
      ${commonMistake ? `<div class="fc-sec fc-warn"><div class="fc-lbl">⚠️ Watch Out / Common Mistake</div><p>${esc(commonMistake)}</p></div>` : ''}
      ${discussionPrompt ? `<div class="fc-sec fc-disc"><div class="fc-lbl">🏫 Classroom &amp; Family Discussion Prompt</div><p>${esc(discussionPrompt)}</p></div>` : ''}
    </div>
  </div>`;
}

// Single delegated click & keyboard handler for ALL flip cards in the app
if (typeof document !== 'undefined' && !document._llFlipBound) {
  document._llFlipBound = true;
  document.addEventListener('click', e => {
    const sayBtn = e.target.closest('[data-fc-say]');
    if (sayBtn) {
      e.stopPropagation();
      if (typeof speak === 'function') {
        speak(sayBtn.dataset.fcSay, sayBtn.dataset.fcLang || undefined, 0.92);
      }
      return;
    }
    const closeBtn = e.target.closest('[data-fc-close]');
    if (closeBtn) {
      e.stopPropagation();
      const card = closeBtn.closest('.fcard');
      if (card) { card.classList.remove('flipped'); card.setAttribute('aria-expanded', 'false'); }
      return;
    }
    const card = e.target.closest('.fcard');
    if (card && !card.classList.contains('flipped')) {
      card.classList.add('flipped');
      card.setAttribute('aria-expanded', 'true');
      if (typeof I18n !== 'undefined') I18n.applyDom(card);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target && e.target.closest ? e.target.closest('.fcard') : null;
    if (!card || e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    const isFlipped = card.classList.toggle('flipped');
    card.setAttribute('aria-expanded', String(isFlipped));
    if (isFlipped && typeof I18n !== 'undefined') I18n.applyDom(card);
  });
}
