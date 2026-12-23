function wrap(f) {
  return f();
}

__native_OptimizeOsr();
for (let i = 0; i < 5; i++) {
  function inner() {}
  wrap(() => Math.round(inner));
}
const dead = 1;
