function make_closure() { return () => { return 42; } }
__native_PrepareFunctionForOptimization(make_closure);
__native_PrepareFunctionForOptimization(make_closure());

function inline_polymorphic(f) {
  let answer = f();
  __native_TurbofanStaticAssert(answer == 42);
}

__native_PrepareFunctionForOptimization(inline_polymorphic);
inline_polymorphic(make_closure());
inline_polymorphic(make_closure());
// Compile using top tier since we need value numbering phase for the
// TurbofanStaticAssert to deduce answer is 42 at compile time. In Turboprop
// this phase is disabled.
__native_OptimizeFunctionOnNextCall(inline_polymorphic);
inline_polymorphic(make_closure());

try {
  inline_polymorphic(3);
} catch(e) {}
