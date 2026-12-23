let s = "========================================";
// Set watchpoints at various tagged-aligned offsets. Offsets like 12, 20, 28
// are 4-byte aligned but not 8-byte aligned.
for (let offset = 8; offset < 32; offset += 4) {
  Sandbox.markForCorruptionOnAccess(s, offset);
}

try {
  s.replace(/=/g, "X");
} catch (e) {
  // Ignore any exceptions from corrupted string access.
}
