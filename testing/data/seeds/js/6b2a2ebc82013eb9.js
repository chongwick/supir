var getIteratorCount = 0;
var iteratorCount = 0;
var iteratorAfterEagerDeoptCount = 0;

function foo(obj) {
    // The following for-of loop uses the iterator protocol to iterate
    // over the 'obj'.
    // The GetIterator bytecode involves 3 steps:
    // 1. method = GetMethod(obj, @@iterator)
    // 2. iterator = Call(method, obj).
    // 3. if(!IsJSReceiver(iterator)) throw SymbolIteratorInvalid.
    for(var x of obj){}
}

// This iterator gets inlined when the 'foo' function is JIT compiled for
// the first time.
var iterator = function() {
    iteratorCount++;
    return {
        next: function() {
            return { done: true };
        }
    }
}

var iteratorAfterEagerDeopt = function() {
    iteratorAfterEagerDeoptCount++;
    return {
        next: function() {
            return { done: true };
        }
    }
}

// Here, retrieval of function at @@iterator has side effect (increments the
// 'getIteratorCount'). Changing the value of 'iterator' in the JIT compiled
// 'foo' causes deoptimization after the count is incremented. Now the deopt
// cannot resume at the beginning of the bytecode because it would end up in
// incrementing the count again.
let y = { get [Symbol.iterator] () {
            getIteratorCount++;
            return iterator;
         }
    };

__native_PrepareFunctionForOptimization(foo);
foo(y);
foo(y);
__native_OptimizeFunctionOnNextCall(foo);

// Change the value of 'iterator' to trigger eager deoptimization of 'foo'.
iterator = iteratorAfterEagerDeopt
foo(y);
assertUnoptimized(foo);
assertEquals(getIteratorCount, 3);
assertEquals(iteratorCount, 2);
assertEquals(iteratorAfterEagerDeoptCount, 1);
