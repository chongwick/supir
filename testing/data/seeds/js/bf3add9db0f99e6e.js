const x = 1n << 100n;
Sandbox.markForCorruptionOnAccess(x, 'raw_digits');
const values = new Set();
for (let i = 0; i < 10; i++) {
  values.add(x * x);
}
assertTrue(values.size > 1, 'The BigInt product should have been mutated');
