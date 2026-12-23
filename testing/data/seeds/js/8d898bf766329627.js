function target(x) {
  if (x) return new Error().stack;
  return 2;
}
const kIsLazy = 1 << 17;
if (!(__native_GetOptimizationStatus(target) & kIsLazy)) {
  target(true);
} else {
  __native_DebugToggleBlockCoverage(true);
  target(false);
  let toggled = false;
  function recurse() {
    try {
      recurse();
    } catch (e) {
      if (!toggled) {
        toggled = true;
        __native_DebugToggleBlockCoverage(false);
      }
    }
  }
  recurse();
}
