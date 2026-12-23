function f(o) {
  return Math.round(o.a);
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
assertEquals(-Infinity, 1/f({a:-0.5}));
assertEquals(4503599627370497, f({a:4503599627370497})); // 2^52 + 1;
assertEquals(1, 1/f({a:0.5}));
assertEquals(8, f({a: {valueOf(){
  __native_DeoptimizeFunction(f);
  return 7.5; }}}));
