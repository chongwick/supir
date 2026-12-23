function f(x) {
  if (x) return 1;
  if (!x) return 2;
  return 3;
}
__native_DebugToggleBlockCoverage(true);
f(true);
