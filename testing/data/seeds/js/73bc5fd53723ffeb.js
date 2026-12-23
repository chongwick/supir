for (let pad = 0; pad < 40; pad++) {
  const s2 = 'function* gen(){ yield 1 }; gen()';
  const s1 = ' '.repeat(pad) + '({ [(g = eval(' + JSON.stringify(s2) +
      '), "k")]: 1, m() { return super.x } }); g';
  let g;
  const src = 'with ({}) { g = eval(' + JSON.stringify(s1) + '); }';
  eval(src);
  g.next();
  const n = __native_GetGeneratorScopeCount(g);
  for (let i = 0; i < n; i++) {
    __native_GetGeneratorScopeDetails(g, i);
  }
}

// Test nested function where inner function has no context, inspecting
// generator scopes.
{
  let g;
  function outer() {
    let captured = 42;
    function inner() {
      const s = 'function* gen(){ yield 1 }; gen()';
      g = eval(s);
    }
    inner();
    return captured;
  }
  outer();
  g.next();
  const n = __native_GetGeneratorScopeCount(g);
  for (let i = 0; i < n; i++) {
    __native_GetGeneratorScopeDetails(g, i);
  }
}
