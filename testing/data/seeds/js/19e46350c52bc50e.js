function test() {}
function foo() {
  // --test() will throw a ReferenceError, making the rest of the for-of loop
  // dead. The destructuring assignment is still part of the same expression,
  // and it generates a try-finally for its iteration, so if it isn't fully
  // eliminated the finally block may resurrect the destructuring assignment
  // loop.
  for (let [x] of --test()) {}
}

__native_PrepareFunctionForOptimization(foo);
try { foo() } catch {}
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch {}
