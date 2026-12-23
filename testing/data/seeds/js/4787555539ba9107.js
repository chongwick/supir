let s = "========================================";
Sandbox.markForCorruptionOnAccess(s, 'chars');

try {
  s.replace(/=/g, "X");
} catch (e) {
  // Ignore any exceptions from corrupted string access.
}
