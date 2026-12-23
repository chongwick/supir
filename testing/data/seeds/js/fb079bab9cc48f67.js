function f(o) {
  return Math.floor(o.a);
}

__native_PrepareFunctionForOptimization(f);
f({a: {valueOf(){ return 7.5; }}});
f({a: {valueOf(){ return 7.5; }}});
f({a: {valueOf(){ return 7.5; }}});
f({a: {valueOf(){ return 7.5; }}});
__native_OptimizeMaglevOnNextCall(f);
assertEquals(NaN, f({a:NaN}));
assertEquals(Infinity, f({a:Infinity}));
assertEquals(-Infinity, f({a:-Infinity}));
assertEquals(-1, 1/f({a:-0.5}));
assertEquals(Infinity, 1/f({a:0.5}));
assertEquals(7, f({a: {valueOf(){
  __native_DeoptimizeFunction(f);
  return 7.5; }}}));
