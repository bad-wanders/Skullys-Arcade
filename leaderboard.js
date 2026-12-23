<script src="../leaderboard.js"></script>
<script>
  window.onMainMenu = () => {
    window.location.href = "../";
  };

  window.onLeaderboard = () => {
    window.location.href = "../#leaderboard-flips";
  };

  window.onGameOver = async (score) => {
    const numeric = Math.floor(Number(score) || 0);
    if (numeric <= 0) return;

    if (!window.SkullyLeaderboard?.submitScore) {
      alert("Leaderboard script not loaded yet.");
      return;
    }

    let callsign = "SOLDIER";
    try {
      const saved = (localStorage.getItem("skully_callsign") || "").trim();
      const entered = window.prompt(
        "Enter callsign for the leaderboard (max 14 chars):",
        saved || "SOLDIER"
      );
      if (entered === null) return;
      callsign = (entered.trim() || saved || "SOLDIER").toUpperCase().slice(0, 14);
      localStorage.setItem("skully_callsign", callsign);
    } catch (e) {}

    try {
      await window.SkullyLeaderboard.submitScore("flips_flying_school", callsign, numeric);
    } catch (e) {
      alert("Failed to submit score to HQ.");
    }
  };
</script>
