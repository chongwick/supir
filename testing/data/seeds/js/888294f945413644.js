const failing_proxy = new Proxy({}, new Proxy({}, {
  get() {
    throw "No trap should fire";
  }
}));

assertThrows(() => async_hooks.createHook(failing_proxy));
