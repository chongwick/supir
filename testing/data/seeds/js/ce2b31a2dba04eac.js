var iteratorCount = 0;
var exceptionCount = 0;

function foo(obj) {
    // The following for-of loop uses the iterator protocol to iterate
    // over the 'obj'.
    // The GetIterator bytecode involves 3 steps:
    // 1. method = GetMethod(obj, @@iterator)
    // 2. iterator = Call(method, obj)
    // 3. if(!IsJSReceiver(iterator)) throw SymbolIteratorInvalid.
     try{
        for(let a of obj){
            assertUnreachable();
        }
    } catch(e){
        exceptionCount++;
    }
}

// This iterator retuns '1' which is not a valid JSReceiver
var iterator = function() {
    iteratorCount++;
    return 1;
}

let y = {
    get [Symbol.iterator]() {
       return iterator;
    }
};

__native_PrepareFunctionForOptimization(foo);
foo(y);
foo(y);
__native_OptimizeFunctionOnNextCall(foo);
foo(y);
assertOptimized(foo);
assertEquals(iteratorCount, 3);
assertEquals(exceptionCount, 3);
