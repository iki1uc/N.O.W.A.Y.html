// Physikalische Konstanten
const G = 6.67430e-11; // Gravitationskonstante

// NOWAY: Gravitation
function gravitation(M, m, r) {
  return (G * M * m) / (r * r);
}

// NOWAY: Umlaufgeschwindigkeit
function orbitVelocity(M, r) {
  return Math.sqrt((G * M) / r);
}

// NOWAY: Energie der Umlaufbahn
function orbitEnergy(M, m, r) {
  return (G * M * m) / (2 * r);
}

// NOWAY: Boost-Energie
function boostEnergy(m, vBoost) {
  return 0.5 * m * vBoost * vBoost;
}

// NOWAY: Gesamtenergie
function totalEnergy(M, m, r, vBoost) {
  return orbitEnergy(M, m, r) + boostEnergy(m, vBoost);
}

// NOWAY: Gesamtbeschleunigung
function nowayAcceleration(M, r, vBoost) {
  const aGrav = (G * M) / (r * r);
  const aBoost = vBoost / r;
  return aGrav + aBoost;
}
