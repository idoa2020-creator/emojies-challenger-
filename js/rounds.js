(function () {
  const categories = [...new Set(window.CHARACTER_DB.map(item => item.category))];
  const difficultyOrder = ['Fácil', 'Media', 'Difícil', 'Extrema'];

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function difficultyProfile(mode, roundIndex, totalRounds) {
    const progress = totalRounds <= 1 ? 0 : roundIndex / (totalRounds - 1);
    if (mode === 'extreme') {
      if (progress < 0.2) return ['Media', 'Difícil'];
      if (progress < 0.7) return ['Difícil', 'Extrema'];
      return ['Extrema', 'Difícil'];
    }
    if (mode === 'quick') {
      if (progress < 0.5) return ['Fácil', 'Media'];
      return ['Media', 'Difícil'];
    }
    if (progress < 0.4) return ['Fácil', 'Media'];
    if (progress < 0.8) return ['Media', 'Difícil'];
    return ['Difícil', 'Extrema'];
  }

  function buildSchedule(players, roundsPerPlayer, mode) {
    const totalTurns = players.length * roundsPerPlayer;
    const schedule = [];
    const used = new Set();
    const categoryCursor = shuffle(categories);
    let catIndex = 0;

    for (let round = 0; round < roundsPerPlayer; round += 1) {
      for (let p = 0; p < players.length; p += 1) {
        const category = categoryCursor[catIndex % categoryCursor.length];
        catIndex += 1;
        const diffChoices = difficultyProfile(mode, round, roundsPerPlayer);
        let candidates = window.CHARACTER_DB.filter(item => item.category === category && diffChoices.includes(item.difficulty) && !used.has(item.id));
        if (!candidates.length) {
          candidates = window.CHARACTER_DB.filter(item => item.category === category && !used.has(item.id));
        }
        if (!candidates.length) {
          candidates = window.CHARACTER_DB.filter(item => !used.has(item.id));
        }
        const card = candidates[Math.floor(Math.random() * candidates.length)];
        used.add(card.id);
        schedule.push({
          turn: schedule.length,
          playerIndex: p,
          round: round + 1,
          card,
        });
      }
      if (round % 2 === 1) {
        categoryCursor.push(categoryCursor.shift());
      }
    }
    return schedule;
  }

  function getModeConfig(mode) {
    if (mode === 'quick') return { roundsPerPlayer: 3, label: 'Modo Rápido' };
    if (mode === 'extreme') return { roundsPerPlayer: 10, label: 'Modo Extremo' };
    return { roundsPerPlayer: 5, label: 'Modo Clásico' };
  }

  window.RoundUtils = {
    shuffle,
    buildSchedule,
    getModeConfig,
    difficultyOrder,
  };
})();
