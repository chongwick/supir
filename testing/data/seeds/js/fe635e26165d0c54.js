(function() {
  function f() {}
  __native_SetAllocationTimeout(1, 1);
  __native_CompileBaseline(f);
  __native_SetAllocationTimeout(-1, 0);
})();

(function() {
  function runEval() {
    return eval('(function g() {})');
  }
  let g1 = runEval();
  gc();
  let g2 = runEval();
  __native_CompileBaseline(g1);
  __native_SetAllocationTimeout(1, 1);
  __native_CompileBaseline(g2);
  __native_SetAllocationTimeout(-1, 0);
})();
