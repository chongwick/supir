let getIteratorCount = 0;
let iteratorCount = 0;
let iteratorAfterEagerDeoptCount = 0;
let triggerLazyDeopt = false;

function foo(obj) {
  // The following for-of loop uses the iterator protocol to iterate
  // over the 'obj'.
  // The GetIterator bytecode involves 3 steps:
  // 1. method = GetMethod(obj, @@iterator)
  // 2. iterator = Call(method, obj).
  // 3. if(!IsJSReceiver(iterator)) throw SymbolIteratorInvalid.
  for (var x of obj) {
  }
}

// The lazy deoptimization is triggerred by setting the
// 'triggerLazyDeopt' to true. And the lazy deopt should
// goto continuation to check the call result is JSReceiver.
var iterator =
  function () {
    if (triggerLazyDeopt) {
      iteratorAfterEagerDeoptCount++;
      __native_DeoptimizeFunction(foo);
      // SymbolIteratorInvalid should be throwed.
      return 1;
    }
    iteratorCount++;
    return {
      next: function () {
        return { done: true };
      }
    }
  }

let y = {
  get [Symbol.iterator]() {
    getIteratorCount++;
    return iterator;
  }
};

__native_PrepareFunctionForOptimization(foo);
foo(y);
foo(y);
__native_OptimizeFunctionOnNextCall(foo);
triggerLazyDeopt = true;
assertThrows(() => {
  foo(y)
}, TypeError, "Result of the Symbol.iterator method is not an object")
assertUnoptimized(foo);
assertEquals(getIteratorCount, 3);
assertEquals(iteratorCount, 2);
assertEquals(iteratorAfterEagerDeoptCount, 1);
