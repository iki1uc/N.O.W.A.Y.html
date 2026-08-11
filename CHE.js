// CHE · Ausgabeformatierung

export function formatNumber(n) {
  return Number(n).toExponential(4);
}

export function formatEpoche(data) {
  return `
NOWAY · SCORE · EPOCHE

Gravitation:        ${formatNumber(data.Fg)} N
Umlaufgeschwindigkeit: ${data.vOrbit.toFixed(2)} m/s
Orbit-Energie:      ${formatNumber(data.EOrbit)} J
Boost-Energie:      ${formatNumber(data.EBoost)} J
Gesamtenergie:      ${formatNumber(data.ETotal)} J
NOWAY-Beschleunigung: ${formatNumber(data.aNoway)} m/s²

Dotierung (exp):    ${data.dot.toFixed(6)}
Slide-Wert (UR):    ${data.slide.toFixed(6)} m

SCORE (optimal):    ${data.score.toFixed(6)}

Narration:
In dieser Epoche steigt die Dotierung exponentiell.
Der Slide-Wert verschiebt das Objekt millimetergenau durch die UR-Welt.
Die Gravitation liefert Kraft, der Boost liefert Richtung.
Die Gesamtenergie bestimmt den NOWAY-SCORE.
`;
}
