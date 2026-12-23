var failing_proxy = new Proxy({}, new Proxy({}, {
  get() { throw "No trap should fire" }}));

assertThrows(() => Object.setPrototypeOf(Object.prototype, failing_proxy), TypeError);
assertThrows(()=>a, ReferenceError);
