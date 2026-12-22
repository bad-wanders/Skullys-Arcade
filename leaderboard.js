const SkullyLeaderboard = (() => {
  const DB_URL = "https://skullys-arcade-default-rtdb.europe-west1.firebasedatabase.app";

  const GAME_NODES = {
    revenge: "revenge",
    defense: "defense",
    pinball: "skullys_pinball",
    skullys_pinball: "skullys_pinball",
    trench: "trench_escape",
    trench_escape: "trench_escape",
    mess: "mess_hall",
    mess_hall: "mess_hall",
    "mess-hall": "mess_hall"
  };

  function resolveNode(game) {
    return GAME_NODES[game] || game;
  }

  async function submitScore(game, rawName, score) {
    const name = (rawName || "SOLDIER").trim().toUpperCase().slice(0, 14);
    const numScore = Math.floor(Number(score)) || 0;
    if (numScore <= 0) return false;

    const entry = { name, score: numScore, date: Date.now() };
    const node = resolveNode(game);

    const res = await fetch(`${DB_URL}/leaderboard/${node}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
    return res.ok;
  }

  async function getTopScores(game, limit = 10) {
    const node = resolveNode(game);
    const res = await fetch(`${DB_URL}/leaderboard/${node}.json`);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data) return [];

    return Object.values(data)
      .filter(item => item && typeof item.score === "number")
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  return { submitScore, getTopScores };
})();
