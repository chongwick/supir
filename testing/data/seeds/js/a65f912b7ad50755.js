(async function testAsyncIteratorPrototypeAsyncDisposeArgCount() {
  async function* generator() {}
  const AsyncIteratorPrototype =
      Object.getPrototypeOf(Object.getPrototypeOf(generator.prototype));

  const iter = Object.create(AsyncIteratorPrototype);
  let returnCalled = false;
  let argumentCount = -1;

  iter.return = async function() {
    argumentCount = arguments.length;
    returnCalled = true;
    return { done: true };
  };

  await iter[Symbol.asyncDispose]();
  assertTrue(returnCalled);
  assertEquals(0, argumentCount);
})();
