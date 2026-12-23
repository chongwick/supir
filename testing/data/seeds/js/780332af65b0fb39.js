function f() {
  let s = 0;
  for (let i = 0; i < 10; i++) {
    s += i;
  }
  return s;
}

__native_EnsureFeedbackVectorForFunction(f);
f();
f();
f();
__native_FinalizeOptimization();
assertOptimized(f);
