(function () {
  const state = {
    mode: 'classic',
    roundsPerPlayer: 5,
    players: [],
    schedule: [],
    turnIndex: 0,
    currentCard: null,
    currentPlayer: null,
    hintsShown: 0,
    attempts: 0,
    timer: 30,
    timerId: null,
    soundOn: true,
    gameStarted: false,
    turnAnimating: false,
    turnResolved: false,
    confettiTimer: null,
  };

  const modeLabels = {
    classic: 'Modo Clásico',
    quick: 'Modo Rápido',
    extreme: 'Modo Extremo',
  };

  const achievementMeta = {
    first: '🥇 Primer Acierto',
    streak3: '🔥 Racha de 3',
    streak5: '⚡ Racha de 5',
    perfect: '🎯 100% Precisión',
    champion: '👑 Campeón',
    legend: '🏆 Leyenda Emoji',
  };

  function init() {
    UI.cacheElements();
    bindEvents();
    hydrateSettings();
    refreshStaticPanels();
    UI.setActiveSection('home');
  }

  function bindEvents() {
    UI.elements.openPlay?.addEventListener('click', openSetup);
    UI.elements.openRules?.addEventListener('click', () => openPanel('rules'));
    UI.elements.openRanking?.addEventListener('click', () => openPanel('ranking'));
    UI.elements.openCredits?.addEventListener('click', () => openPanel('credits'));
    UI.elements.closeOverlay?.addEventListener('click', closePanels);
    UI.elements.playerCount.addEventListener('change', () => {
      const count = Number(UI.elements.playerCount.value);
      UI.renderPlayerInputs(count, []);
    });
    UI.elements.modeSelect.addEventListener('change', () => {
      const mode = UI.elements.modeSelect.value;
      const config = RoundUtils.getModeConfig(mode);
      UI.toast(`${config.label} seleccionado`, 'info');
    });
    UI.elements.setupForm.addEventListener('submit', startGameFromSetup);
    UI.elements.answerForm.addEventListener('submit', handleAnswerSubmit);
    UI.elements.hintBtn.addEventListener('click', revealHint);
    UI.elements.skipBtn.addEventListener('click', skipTurn);
    UI.elements.nextBtn.addEventListener('click', skipTurn);
    UI.elements.restartBtn.addEventListener('click', restartGame);
    UI.elements.backHomeBtn.addEventListener('click', backToHome);
    UI.elements.soundToggle.addEventListener('click', toggleSound);
    UI.elements.finalModal.addEventListener('click', (ev) => {
      if (ev.target === UI.elements.finalModal) hideFinal();
    });
    document.addEventListener('keydown', handleKeyboard);
    window.addEventListener('click', handlePanelCloseButtons);
  }

  function hydrateSettings() {
    const settings = PlayerUtils.loadSettings();
    if (typeof settings.soundOn === 'boolean') {
      state.soundOn = settings.soundOn;
    }
    UI.elements.soundToggle.innerHTML = state.soundOn ? '🔊 Sonido' : '🔇 Sonido';
  }

  function refreshStaticPanels() {
    const history = PlayerUtils.loadHistory();
    const leaderboard = PlayerUtils.getLeaderboardFromHistory(history);
    UI.renderLeaderboard(leaderboard);
    UI.renderHistory(history);
  }

  function openSetup() {
    UI.elements.setup.classList.remove('hidden');
    UI.renderPlayerInputs(Number(UI.elements.playerCount.value || 2), []);
    UI.elements.playerInputs.querySelector('input')?.focus();
    playSound('click');
  }

  function closePanels() {
    UI.elements.setup.classList.add('hidden');
    UI.setActiveSection('home');
    UI.elements.overlay.classList.add('hidden');
  }

  function openPanel(panelName) {
    UI.elements.overlay.classList.remove('hidden');
    UI.setActiveSection(panelName);
  }

  function handlePanelCloseButtons(event) {
    if (!event.target.matches('[data-close-panel]')) return;
    closePanels();
    refreshStaticPanels();
  }

  function startGameFromSetup(event) {
    event.preventDefault();
    const mode = UI.elements.modeSelect.value;
    const count = Number(UI.elements.playerCount.value);
    const names = Array.from(UI.elements.playerInputs.querySelectorAll('input')).map((input) => input.value.trim()).filter(Boolean);
    if (names.length !== count) {
      UI.toast('Completa los nombres de todos los jugadores.', 'warning');
      return;
    }
    const config = RoundUtils.getModeConfig(mode);
    state.mode = mode;
    state.roundsPerPlayer = config.roundsPerPlayer;
    state.players = names.map((name, index) => PlayerUtils.createPlayer(name, index));
    state.schedule = RoundUtils.buildSchedule(state.players, state.roundsPerPlayer, mode);
    state.turnIndex = 0;
    state.gameStarted = true;
    state.turnAnimating = false;
    UI.elements.setup.classList.add('hidden');
    UI.setActiveSection('game');
    UI.elements.modePill.textContent = config.label;
    UI.toast(`Comienza ${config.label}`, 'success');
    startCurrentTurn();
  }

  function startCurrentTurn() {
    clearTimer();
    const turn = state.schedule[state.turnIndex];
    if (!turn) {
      finishGame();
      return;
    }
    state.currentCard = turn.card;
    state.currentPlayer = state.players[turn.playerIndex];
    state.hintsShown = 0;
    state.attempts = 0;
    state.timer = 30;
    state.turnResolved = false;
    UI.elements.turnPill.textContent = `Turno: ${state.currentPlayer.name}`;
    UI.elements.roundPill.textContent = `Ronda ${turn.round}/${state.roundsPerPlayer}`;
    UI.elements.categoryTag.textContent = state.currentCard.category;
    UI.elements.difficultyTag.textContent = state.currentCard.difficulty;
    UI.elements.emojis.textContent = state.currentCard.emojis;
    UI.renderHints(state.currentCard.hints, state.hintsShown);
    UI.renderScoreboard(state.players, state.currentPlayer.id);
    UI.elements.answerInput.value = '';
    UI.setFeedback('Selecciona la respuesta correcta.', 'info');
    renderOptions();
    animateTurnCard();
    playSound('turn');
    UI.setProgress(state.timer);
    state.timerId = setInterval(() => {
      state.timer -= 1;
      UI.setProgress(state.timer);
      if (state.timer <= 10) {
        UI.elements.timeBar.classList.add('danger');
      } else {
        UI.elements.timeBar.classList.remove('danger');
      }
      if (state.timer <= 0) {
        failTurn('Se acabó el tiempo. Respuesta: '+state.currentCard.character);
      }
    }, 1000);
  }

  function animateTurnCard() {
    if (state.turnAnimating) return;
    state.turnAnimating = true;
    UI.elements.characterCard.classList.remove('slide-in');
    void UI.elements.characterCard.offsetWidth;
    UI.elements.characterCard.classList.add('slide-in');
    setTimeout(() => { state.turnAnimating = false; }, 300);
  }

  function handleAnswerSubmit(event) {
    event.preventDefault();
    if (!state.currentCard) return;
    const answer = PlayerUtils.normalize(UI.elements.answerInput.value);
    if (!answer) {
      UI.toast('Escribe una respuesta.', 'warning');
      return;
    }
    const correct = state.currentCard.answers.some((expected) => {
      const normalizedExpected = PlayerUtils.normalize(expected);
      return answer === normalizedExpected || answer.includes(normalizedExpected) || normalizedExpected.includes(answer);
    }) || answer === PlayerUtils.normalize(state.currentCard.character);
    if (correct) {
      resolveCorrect();
    } else {
      resolveWrongAttempt();
    }
  }

  function resolveCorrect() {
    if (state.turnResolved || !state.currentCard) return;
    state.turnResolved = true;
    clearTimer();
    const player = state.currentPlayer;
    const scoreMap = [10, 7, 5];
    const points = scoreMap[Math.min(state.attempts, 2)] || 5;
    player.score += points;
    player.correct += 1;
    player.streak += 1;
    if (!player.firstCorrectAwarded) {
      player.firstCorrectAwarded = true;
      award(player, achievementMeta.first);
    }
    if (player.streak === 3 && !player.streak3Awarded) {
      player.streak3Awarded = true;
      player.score += 5;
      award(player, achievementMeta.streak3);
    }
    if (player.streak === 5 && !player.streak5Awarded) {
      player.streak5Awarded = true;
      player.score += 10;
      award(player, achievementMeta.streak5);
    }
    UI.setFeedback(`¡Correcto! +${points} puntos`, 'success');
    UI.toast(`${player.name} acertó`, 'success');
    confettiBurst();
    playSound('correct');
    UI.renderScoreboard(state.players, state.currentPlayer.id);
    setTimeout(nextTurn, 800);
  }

  function resolveWrongAttempt() {
    if (state.turnResolved || !state.currentCard) return;
    state.attempts += 1;
    if (state.attempts < 3) {
      state.currentPlayer.streak = 0;
      UI.setFeedback(`Incorrecto. Intento ${state.attempts + 1} de 3.`, 'warning');
      shakeCard();
      playSound('wrong');
      if (state.attempts === 1) {
        UI.toast('Segundo intento disponible', 'info');
      }
      UI.elements.answerInput.select();
      return;
    }
    failTurn('Agotaste los 3 intentos. Respuesta: '+state.currentCard.character);
  }

  function failTurn(message) {
    if (state.turnResolved) return;
    state.turnResolved = true;
    clearTimer();
    const player = state.currentPlayer;
    player.wrong += 1;
    player.streak = 0;
    state.currentCard = null;
    UI.setFeedback(message, 'danger');
    UI.toast(message, 'warning');
    shakeCard();
    playSound('wrong');
    setTimeout(nextTurn, 850);
  }

  function revealHint() {
    if (!state.currentCard) return;
    if (state.hintsShown >= state.currentCard.hints.length) {
      UI.toast('Ya no hay más pistas.', 'info');
      return;
    }
    state.hintsShown += 1;
    state.currentPlayer.score = Math.max(0, state.currentPlayer.score - 2);
    UI.renderHints(state.currentCard.hints, state.hintsShown);
    UI.setFeedback(`Pista revelada. -2 puntos`, 'info');
    playSound('click');
    confettiSmall();
  }

  function skipTurn() {
    if (!state.currentCard) return;
    failTurn('El jugador decidió pasar.');
  }

  function nextTurn() {
    clearTimer();
    state.turnIndex += 1;
    state.currentCard = null;
    state.currentPlayer = null;
    UI.elements.timeBar.classList.remove('danger');
    if (state.turnIndex >= state.schedule.length) {
      finishGame();
      return;
    }
    startCurrentTurn();
  }

  function renderOptions() {
    const container = document.getElementById('options-container');
    if (!container || !state.currentCard) return;
    const database = window.CHARACTER_DB || window.charactersDatabase || window.database || [];
    const distractors = RoundUtils.shuffle(
      database.filter((item) => item.character !== state.currentCard.character)
    ).slice(0, 3).map((item) => item.character);
    const options = RoundUtils.shuffle([state.currentCard.character, ...distractors]);
    container.innerHTML = options.map((option) => (
      `<button type="button" class="option-btn" data-answer="${UI.escapeHtml(option)}">${UI.escapeHtml(option)}</button>`
    )).join('');
    container.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        if (state.turnResolved) return;
        if (button.dataset.answer === state.currentCard.character) {
          resolveCorrect();
        } else {
          resolveWrongAttempt();
        }
      });
    });
  }

  function finishGame() {
    clearTimer();
    const players = state.players.map((player) => {
      const accuracy = PlayerUtils.calculateAccuracy(player);
      if (accuracy === 100 && !player.perfectAwarded && player.correct > 0) {
        player.perfectAwarded = true;
        award(player, achievementMeta.perfect);
      }
      return { ...player, accuracy, achievements: Array.from(player.achievements) };
    });
    players.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
    const winner = players[0];
    winner.achievements.push(achievementMeta.champion);
    if (winner.score >= 120) winner.achievements.push(achievementMeta.legend);
    const badges = [...new Set(players.flatMap((p) => p.achievements))];
    saveMatchHistory(players, winner.name);
    UI.renderScoreboard(state.players);
    UI.renderFinalModal({ players, winner, badges });
    playSound('winner');
    megaCelebration();
  }

  function saveMatchHistory(players, winnerName) {
    const history = PlayerUtils.loadHistory();
    history.push({
      date: new Date().toISOString(),
      mode: state.mode,
      modeLabel: modeLabels[state.mode],
      winner: winnerName,
      participants: players.map((player) => ({
        name: player.name,
        score: player.score,
        correct: player.correct,
        wrong: player.wrong,
        accuracy: player.accuracy,
      })),
    });
    PlayerUtils.saveHistory(history.slice(-50));
    refreshStaticPanels();
  }

  function award(player, badge) {
    if (!player.achievements.has(badge)) {
      player.achievements.add(badge);
      UI.toast(`${player.name} desbloqueó ${badge}`, 'success');
    }
  }

  function restartGame() {
    UI.elements.finalModal.classList.add('hidden');
    openSetup();
  }

  function backToHome() {
    hideFinal();
    state.gameStarted = false;
    UI.setActiveSection('home');
    refreshStaticPanels();
  }

  function hideFinal() {
    UI.elements.finalModal.classList.add('hidden');
  }

  function toggleSound() {
    state.soundOn = !state.soundOn;
    UI.elements.soundToggle.innerHTML = state.soundOn ? '🔊 Sonido' : '🔇 Sonido';
    PlayerUtils.saveSettings({ soundOn: state.soundOn });
    UI.toast(state.soundOn ? 'Sonido activado' : 'Sonido desactivado', 'info');
    playSound('click');
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function handleKeyboard(event) {
    if (UI.elements.setup && !UI.elements.setup.classList.contains('hidden')) return;
    if (event.key.toLowerCase() === 'h' && !UI.elements.game.classList.contains('hidden')) {
      revealHint();
    }
    if (event.key === 'Escape') {
      hideFinal();
      closePanels();
    }
  }

  function shakeCard() {
    UI.elements.characterCard.classList.remove('shake');
    void UI.elements.characterCard.offsetWidth;
    UI.elements.characterCard.classList.add('shake');
    setTimeout(() => UI.elements.characterCard.classList.remove('shake'), 350);
  }

  function confettiBurst() {
    launchConfetti(26, 5400);
  }

  function confettiSmall() {
    launchConfetti(10, 1500);
  }

  function megaCelebration() {
    launchConfetti(90, 7000);
    UI.elements.finalModal.classList.add('celebrate');
    setTimeout(() => UI.elements.finalModal.classList.remove('celebrate'), 6000);
  }

  function launchConfetti(amount, duration) {
    const container = document.querySelector('#confetti-layer');
    if (!container) return;
    const colors = ['#7c3aed', '#22c55e', '#06b6d4', '#f59e0b', '#ef4444', '#ec4899'];
    for (let i = 0; i < amount; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${1.8 + Math.random() * 1.8}s`;
      piece.style.transform = `translateY(-20px) rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), duration);
    }
  }

  function playSound(type) {
    if (!state.soundOn) return;
    try {
      const audioCtx = playSound.audioCtx || (playSound.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      const tones = {
        correct: [523.25, 659.25, 783.99],
        wrong: [220, 180],
        turn: [329.63, 392],
        winner: [392, 523.25, 659.25, 783.99],
        click: [440],
      };
      const sequence = tones[type] || tones.click;
      let currentTime = audioCtx.currentTime;
      sequence.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type === 'wrong' ? 'sawtooth' : 'triangle';
        o.frequency.value = freq;
        o.connect(g);
        g.connect(audioCtx.destination);
        g.gain.setValueAtTime(0.0001, currentTime);
        g.gain.exponentialRampToValueAtTime(0.14, currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, currentTime + 0.12 + idx * 0.04);
        o.start(currentTime);
        o.stop(currentTime + 0.18 + idx * 0.04);
        currentTime += 0.12;
      });
    } catch (error) {
      // Silent fallback
    }
  }

  window.addEventListener('DOMContentLoaded', init);
})();
