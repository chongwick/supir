async function loop() {
  function disposal() {}
  const stack = new AsyncDisposableStack();
  stack[Symbol.dispose] = disposal;
  stack.use(stack).disposeAsync();
  return await loop();
}
assertThrowsAsync(loop(), RangeError);
