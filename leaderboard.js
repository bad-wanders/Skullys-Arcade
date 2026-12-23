(() => {
  const DB_URL = "https://skullys-arcade-default-rtdb.europe-west1.firebasedatabase.app";

  const GAME_NODES = {
    revenge: "revenge",
    defense: "defense",
    pinball: "pinball",
    trench: "trench_escape",
    mess_hall: "mess_hall",
    flips_flying_school: "flips_flying_school"
  };

  function resolveNode(game) {
    return GAME_NODES[game] || String(game || "revenge").replace(/[^a-zA-Z0-9_-]/g, "_");
  }

  function cleanName(name) {
    const cleaned = String(name || "SOLDIER")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9 _.-]/g, "")
      .slice(0, 14);
    return cleaned || "SOLDIER";
  }

  async function submitScore(game, callsign, score) {
    const numeric = Math.floor(Number(score) || 0);
    if (numeric <= 0) return false;

    const node = resolveNode(game);
    const name = cleanName(callsign);
    const payload = {
      name,
      callsign: name,
      score: numeric,
      updatedAt: Date.now()
    };

    const res = await fetch(`${DB_URL}/leaderboard/${node}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    return res.ok;
  }

  async function getTopScores(game, limit = 10) {
    const node = resolveNode(game);
    const res = await fetch(`${DB_URL}/leaderboard/${node}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    if (!data || typeof data !== "object") return [];

    return Object.values(data)
      .filter((entry) => entry && Number.isFinite(Number(entry.score)))
      .map((entry) => ({
        name: cleanName(entry.name || entry.callsign),
        score: Math.floor(Number(entry.score))
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  window.SkullyLeaderboard = {
    submitScore,
    getTopScores
  };
})();
