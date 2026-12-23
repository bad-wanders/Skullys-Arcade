<script src="../leaderboard.js"></script>
<script>
  window.onMainMenu = () => {
    window.location.href = "../";
  };

  window.onLeaderboard = () => {
    window.location.href = "../#leaderboard-flips";
  };

  window.onGameOver = async (score) => {
    if (!score || score <= 0) return;

    let callsign = "";
    try {
      callsign = (localStorage.getItem("skully_callsign") || "").trim();
      if (!callsign) {
        const entered = window.prompt("Enter callsign for the leaderboard (max 14 chars):", "SOLDIER");
        callsign = (entered || "SOLDIER").trim().slice(0, 14);
        if (callsign) localStorage.setItem("skully_callsign", callsign);
      }
    } catch (e) {
      callsign = "SOLDIER";
    }

    if (window.SkullyLeaderboard?.submitScore) {
      await SkullyLeaderboard.submitScore("flips_flying_school", callsign || "SOLDIER", score);
    }
  };
</script>
