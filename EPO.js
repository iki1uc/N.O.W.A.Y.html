// EPOCHE · Physik + Dotierung + Slide + Score

export const G = 6.67430e-11; // Gravitationskonstante

// Gravitation
export function gravitation(M, m, r) {
  return (G * M * m) / (r * r);
}

// Umlaufgeschwindigkeit
export function orbitVelocity(M, r) {
  return Math.sqrt((G * M) / r);
}

// Energie der Umlaufbahn
export function orbitEnergy(M, m, r) {
  return (G * M * m) / (2 * r);
}

// Boost-Energie
export function boostEnergy(m, vBoost) {
  return 0.5 * m * vBoost * vBoost;
}

// Gesamtenergie
export function totalEnergy(M, m, r, vBoost) {
  return orbitEnergy(M, m, r) + boostEnergy(m, vBoost);
}

// NOWAY-Beschleunigung
export function nowayAcceleration(M, r, vBoost) {
  const aGrav = (G * M) / (r * r);
  const aBoost = vBoost / r;
  return aGrav + aBoost;
}

// Dotierung (exponentiell)
export function dotierung(D0, k, t) {
  return D0 * Math.exp(k * t);
}

// Slide-Wert (UR-Welt)
export function slideValue(S0, v, a, t) {
  return S0 + v * t + 0.5 * a * t * t;
}

// SCORE (optimale Kombination)
export function score(E, D, S) {
  return (E * 0.5) + (D * 0.3) + (S * 0.2);
}
