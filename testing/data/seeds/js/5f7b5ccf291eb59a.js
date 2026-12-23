function loop() {
  try {
    return loop();
  } catch (e) {
    return async_function();
  }
}
assertThrowsAsync(loop(), RangeError);
async function dispose_function() {
  let stack = new AsyncDisposableStack();
  stack.use();
  await stack.disposeAsync();
}
async function async_function() {
  await dispose_function();
}
