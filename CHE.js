<div class="box">
  <h2>NOWAY · Physikalische Werte</h2>
  <pre id="noway"></pre>
</div>

<script>
  const M = 5e30;   // Masse des Schwarzen Lochs
  const m = 1000;   // Masse des Objekts
  const r = 1e7;    // Abstand
  const vBoost = 5000; // eigener Schub

  const result = {
    gravitation: gravitation(M, m, r),
    orbitVelocity: orbitVelocity(M, r),
    orbitEnergy: orbitEnergy(M, m, r),
    boostEnergy: boostEnergy(m, vBoost),
    totalEnergy: totalEnergy(M, m, r, vBoost),
    nowayAcceleration: nowayAcceleration(M, r, vBoost)
  };

  document.getElementById("noway").textContent =
    JSON.stringify(result, null, 2);
</script>
