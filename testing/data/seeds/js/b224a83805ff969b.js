const holder = { a: 1.5, b: 1 };
let materialized;

function inspect() {
  // Reading inlinedCallee.arguments[0] materializes the captured
  // HeapNumber(1.0) into MaterializedObjectStore and triggers lazy deopt.
  materialized = inlinedCallee.arguments[0];
}

function inlinedCallee() {
  inspect();
}

function materializeSmiHeapNumber() {
  const literal = { a: 1, b: 1 };
  // Non-literal operands avoid parser folding so background compilation pauses
  // between reading the double-field boilerplate and loading `a`.
  const left = 'hello_';
  const right = 'world_';
  const concat = left + right;
  const value = literal.a;
  inlinedCallee(value);
}

__native_PrepareFunctionForOptimization(inspect);
__native_PrepareFunctionForOptimization(inlinedCallee);
__native_PrepareFunctionForOptimization(materializeSmiHeapNumber);
materializeSmiHeapNumber();
materializeSmiHeapNumber();

__native_BlockAt('ConcurrentConcatenateStrings', 10000);
__native_OptimizeFunctionOnNextCall(materializeSmiHeapNumber, 'concurrent');
materializeSmiHeapNumber();
const blocked = __native_WaitUntilBlocked('ConcurrentConcatenateStrings', 10000);
// Generalize field `a` from Double to Tagged mid-compilation so loading
// `literal.a` forwards to the virtual HeapNumber(1.0) box.
holder.a = 'tagged';
const resumed = __native_Resume('ConcurrentConcatenateStrings');
__native_FinalizeOptimization();
assertTrue(blocked);
assertTrue(resumed);

materializeSmiHeapNumber();
assertUnoptimized(materializeSmiHeapNumber);
assertEquals(1, materialized);
