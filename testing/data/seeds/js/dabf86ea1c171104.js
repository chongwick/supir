const z = 4;

// Block local
{
  const z = 5;
}

assert.sameValue(z, 4);

if (true) {
  const z = 1;
  assert.sameValue(z, 1);
}
