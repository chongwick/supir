assertThrows(function() {
  const p = new Proxy({}, {});
  (new Set).add(p);  // Compute the hash code for p.
  null[p] = 0;
});
