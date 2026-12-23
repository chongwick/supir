{
  function f() {
    for(let i = 0; i < 10; ++i){
      __native_PrepareFunctionForOptimization(f);
      try{
        // Carefully constructed by a fuzzer to use a new register for s(), whose
        // write is dead due to the unconditional throw after s()=N, but which is
        // read in the ({...g}) call, which therefore must also be marked dead and
        // elided.
        with(f&&g&&(s()=N)({...g})){}
      } catch {}
      __native_OptimizeOsr();
    }
  }
  __native_EnsureFeedbackVectorForFunction(f);
  f();
}
