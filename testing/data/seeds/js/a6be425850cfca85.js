function* asm() {
  "use asm";
  function x(v) {
    v = v | 0;
  }
  return x;
}

// 'function*' creates a generator with an implicit 'next' method.
asm().next();
