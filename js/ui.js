(function () {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  const elements = {};
  function cacheElements() {
    elements.app = $('#app');
    elements.home = $('#home-screen');
    elements.setup = $('#setup-modal');
    elements.setupForm = $('#setup-form');
    elements.modeSelect = $('#mode-select');
    elements.playerCount = $('#player-count');
    elements.playerInputs = $('#player-inputs');
    elements.startBtn = $('#start-game-btn');
    elements.game = $('#game-screen');
    elements.scoreboardHome = $('#scoreboard-home');
    elements.scoreboardGame = $('#scoreboard-game');
    elements.turnPill = $('#turn-pill');
    elements.roundPill = $('#round-pill');
    elements.modePill = $('#mode-pill');
    elements.characterCard = $('#character-card');
    elements.emojis = $('#emoji-clue');
    elements.categoryTag = $('#category-tag');
    elements.difficultyTag = $('#difficulty-tag');
    elements.hintsList = $('#hints-list');
    elements.answerForm = $('#answer-form');
    elements.answerInput = $('#answer-input');
    elements.submitBtn = $('#submit-answer-btn');
    elements.hintBtn = $('#hint-btn');
    elements.skipBtn = $('#skip-btn');
    elements.timeBar = $('#time-bar');
    elements.timeLabel = $('#time-label');
    elements.feedback = $('#feedback');
    elements.toastLayer = $('#toast-layer');
    elements.rankingPanel = $('#ranking-panel');
    elements.historyPanel = $('#history-panel');
    elements.rulesPanel = $('#rules-panel');
    elements.creditsPanel = $('#credits-panel');
    elements.overlay = $('#overlay');
    elements.liveRegion = $('#live-region');
    elements.soundToggle = $('#sound-toggle');
    elements.restartBtn = $('#restart-btn');
    elements.backHomeBtn = $('#back-home-btn');
    elements.nextBtn = $('#next-turn-btn');
    elements.finalModal = $('#final-modal');
    elements.finalTitle = $('#final-title');
    elements.finalBody = $('#final-body');
    elements.finalTrophy = $('#final-trophy');
    elements.finalTable = $('#final-table');
    elements.finalBadges = $('#final-badges');
    elements.openRules = $('#open-rules');
    elements.openRanking = $('#open-ranking');
    elements.openCredits = $('#open-credits');
    elements.openPlay = $('#open-play');
    elements.closeOverlay = $('#close-overlay');
  }

  function show(el) { el?.classList.remove('hidden'); }
  function hide(el) { el?.classList.add('hidden'); }

  function setActiveSection(sectionName) {
    ['home', 'game', 'rankingPanel', 'historyPanel', 'rulesPanel', 'creditsPanel'].forEach((key) => {
      if (elements[key]) hide(elements[key]);
    });
    if (sectionName === 'home') show(elements.home);
    if (sectionName === 'game') show(elements.game);
    if (sectionName === 'ranking') show(elements.rankingPanel);
    if (sectionName === 'history') show(elements.historyPanel);
    if (sectionName === 'rules') show(elements.rulesPanel);
    if (sectionName === 'credits') show(elements.creditsPanel);
  }

  function renderPlayerInputs(count, existingNames = []) {
    elements.playerInputs.innerHTML = '';
    for (let i = 0; i < count; i += 1) {
      const wrapper = document.createElement('label');
      wrapper.className = 'player-field';
      wrapper.innerHTML = `
        <span>Jugador ${i + 1}</span>
        <input type="text" name="player-${i}" maxlength="18" autocomplete="off" placeholder="Nombre del jugador ${i + 1}" value="${existingNames[i] || ''}" required />
      `;
      elements.playerInputs.appendChild(wrapper);
    }
  }

  function renderScoreboard(players, activePlayerId = null) {
    const sorted = players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
    const markup = sorted.map((player, idx) => `
      <article class="score-row ${player.id === activePlayerId ? 'active' : ''}">
        <div>
          <strong>${idx + 1}. ${escapeHtml(player.name)}</strong>
          <small>${player.correct} aciertos · ${player.wrong} fallos</small>
        </div>
        <div class="score-meta">
          <span>${player.score} pts</span>
          <small>${player.streak ? `Racha ${player.streak}` : '&nbsp;'}</small>
        </div>
      </article>
    `).join('');
    if (elements.scoreboardHome) elements.scoreboardHome.innerHTML = markup;
    if (elements.scoreboardGame) elements.scoreboardGame.innerHTML = markup;
  }

  function renderHints(hints, shownCount) {
    elements.hintsList.innerHTML = hints.map((hint, idx) => `
      <li class="${idx < shownCount ? 'revealed' : ''}">
        <span class="hint-bullet">${idx + 1}</span>
        <span>${idx < shownCount ? escapeHtml(hint) : 'Pista bloqueada'}</span>
      </li>
    `).join('');
  }

  function renderLeaderboard(rows) {
    if (!rows.length) {
      elements.rankingPanel.innerHTML = `<div class="empty-state"><h2>Ranking</h2><p>Aún no hay partidas guardadas.</p></div>`;
      return;
    }
    elements.rankingPanel.innerHTML = `
      <div class="panel-head"><h2>Ranking Global</h2><button class="ghost-button" data-close-panel>Volver</button></div>
      <div class="table-card">
        <table>
          <thead><tr><th>Posición</th><th>Jugador</th><th>Puntos</th><th>Aciertos</th><th>Fallos</th><th>Éxito</th></tr></thead>
          <tbody>
            ${rows.slice(0, 10).map((row, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(row.name)}</td>
                <td>${row.score}</td>
                <td>${row.correct}</td>
                <td>${row.wrong}</td>
                <td>${row.accuracy}%</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderHistory(history) {
    if (!history.length) {
      elements.historyPanel.innerHTML = `<div class="empty-state"><h2>Historial</h2><p>Las partidas guardadas aparecerán aquí.</p></div>`;
      return;
    }
    elements.historyPanel.innerHTML = `
      <div class="panel-head"><h2>Historial de Partidas</h2><button class="ghost-button" data-close-panel>Volver</button></div>
      <div class="history-grid">
        ${history.slice().reverse().map((match) => `
          <article class="history-card">
            <div class="history-top">
              <strong>${escapeHtml(match.modeLabel)}</strong>
              <span>${new Date(match.date).toLocaleString()}</span>
            </div>
            <p>Ganador: <strong>${escapeHtml(match.winner)}</strong></p>
            <p>Participantes: ${match.participants.map(p => escapeHtml(p.name)).join(', ')}</p>
            <p>Puntajes: ${match.participants.map(p => `${escapeHtml(p.name)} ${p.score}`).join(' · ')}</p>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderFinalModal(result) {
    elements.finalTitle.textContent = `${result.winner.name} gana la partida`;
    elements.finalBody.textContent = `Con ${result.winner.score} puntos y ${result.winner.correct} aciertos, ${result.winner.name} se corona como campeón.`;
    elements.finalTrophy.textContent = result.winner.score >= 120 ? '🏆 Leyenda Emoji' : '🏆 Campeón Emoji';
    elements.finalTable.innerHTML = result.players.map((player, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(player.name)}</td>
        <td>${player.score}</td>
        <td>${player.correct}</td>
        <td>${player.wrong}</td>
        <td>${player.accuracy}%</td>
      </tr>
    `).join('');
    elements.finalBadges.innerHTML = result.badges.map((badge) => `<span class="badge">${badge}</span>`).join('');
    show(elements.finalModal);
  }

  function toast(message, tone = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.textContent = message;
    elements.toastLayer.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }

  function setFeedback(message, tone = 'info') {
    elements.feedback.textContent = message;
    elements.feedback.dataset.tone = tone;
    elements.liveRegion.textContent = message;
  }

  function setProgress(remainingSeconds, totalSeconds = 30) {
    const pct = Math.max(0, Math.min(100, (remainingSeconds / totalSeconds) * 100));
    elements.timeBar.style.width = `${pct}%`;
    elements.timeLabel.textContent = `${remainingSeconds}s`;
  }

  function escapeHtml(text) {
    return (text || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  window.UI = {
    elements,
    cacheElements,
    show,
    hide,
    setActiveSection,
    renderPlayerInputs,
    renderScoreboard,
    renderHints,
    renderLeaderboard,
    renderHistory,
    renderFinalModal,
    toast,
    setFeedback,
    setProgress,
    escapeHtml,
  };
})();
