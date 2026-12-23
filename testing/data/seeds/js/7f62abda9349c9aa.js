(function TestWrappedFunctionNameStackOverflow() {
  const shadowRealm = new ShadowRealm();
  let otherBind = shadowRealm.evaluate('function foo(fn) { return fn.bind(1); }; foo');

  let fn = () => {};
  for(let i = 0; i < 1024 * 50; i++) {
    fn = otherBind(fn.bind(1));
  }
  assertThrows(() => {
    fn.name;
  }, RangeError, 'Maximum call stack size exceeded');
})();
