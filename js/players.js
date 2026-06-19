(function () {
  const STORAGE_KEYS = {
    history: 'emojiChallengeHistory',
    settings: 'emojiChallengeSettings',
  };

  function createPlayer(name, index) {
    return {
      id: index + 1,
      name: name.trim() || `Jugador ${index + 1}`,
      score: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      achievements: new Set(),
      firstCorrectAwarded: false,
      streak3Awarded: false,
      streak5Awarded: false,
      perfectAwarded: false,
      championAwarded: false,
      legendAwarded: false,
    };
  }

  function normalize(text) {
    return (text || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function calculateAccuracy(player) {
    const total = player.correct + player.wrong;
    if (!total) return 0;
    return Math.round((player.correct / total) * 100);
  }

  function getLeaderboardFromHistory(history) {
    const rows = [];
    history.forEach((match) => {
      match.participants.forEach((p) => {
        rows.push({
          name: p.name,
          score: p.score,
          correct: p.correct,
          wrong: p.wrong,
          accuracy: p.accuracy,
          date: match.date,
          mode: match.mode,
          winner: match.winner === p.name,
        });
      });
    });
    return rows.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || new Date(b.date) - new Date(a.date));
  }

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
    } catch (error) {
      return [];
    }
  }

  function saveHistory(history) {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }

  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || '{}');
    } catch (error) {
      return {};
    }
  }

  function saveSettings(settings) {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }

  window.PlayerUtils = {
    createPlayer,
    normalize,
    calculateAccuracy,
    getLeaderboardFromHistory,
    loadHistory,
    saveHistory,
    loadSettings,
    saveSettings,
  };
})();
