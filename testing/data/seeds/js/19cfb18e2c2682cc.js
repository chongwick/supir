(async function test() {
  let promise = undefined;
  let boom = {
    toString: function() {
      assertSame(undefined, promise);
      promise = WebAssembly.instantiate();
      throw new Error('foo');
    }
  };

  assertThrows(
      () => new WebAssembly.Memory({initial: boom, index: boom}), Error, 'foo');
  assertInstanceof(promise, Promise);
  assertThrowsAsync(promise);
})();
