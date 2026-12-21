const SkullyLeaderboard = (() => {
  const DB_URL = "https://skullys-arcade-default-rtdb.europe-west1.firebasedatabase.app";

  async function submitScore(game, rawName, score) {
    const name = (rawName || "SOLDIER").trim().toUpperCase().slice(0, 14);
    const numScore = Math.floor(Number(score)) || 0;
    if (numScore <= 0) return false;

    const entry = { name, score: numScore, date: Date.now() };

    const res = await fetch(`${DB_URL}/leaderboard/${game}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
    return res.ok;
  }

  async function getTopScores(game, limit = 10) {
    const res = await fetch(`${DB_URL}/leaderboard/${game}.json`);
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
