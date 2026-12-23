let prepareStackTraceCalled = false;
Error.prepareStackTrace = (e, frames) => {
  prepareStackTraceCalled = true;
  assertEquals(5, frames.length);

  assertEquals(foo, frames[0].getFunction());
  assertEquals(object.toString, frames[1].getFunction());
  assertEquals("print", frames[2].getFunctionName());
  assertEquals(undefined, frames[2].getFunction());
  assertEquals("bar", frames[3].getFunctionName());
  assertEquals(undefined, frames[3].getFunction());
  return frames;
};

function foo() { throw new Error(); }
const object = { toString: () => { return foo(); } };

function bar() {
  print(object);
}

__native_PrepareFunctionForOptimization(bar);
try { bar(); } catch (e) {}
try { bar(); } catch (e) {}
__native_OptimizeFunctionOnNextCall(bar);

try { bar(); } catch(e) {
  // Trigger prepareStackTrace.
  e.stack;
}

assertOptimized(bar);
assertTrue(prepareStackTraceCalled);
