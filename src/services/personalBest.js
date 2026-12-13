function personalBest(sets) {
  if (!sets.length) return 0;
  return Math.max(...sets.map((s) => s.weight));
}
module.exports = personalBest;