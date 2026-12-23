function x() {
  let obj = { foo: "bar" };
  obj.toJSON = 42;
  obj.__proto__ = new Proxy([], {});
  assertTrue(__native_HasFastProperties(obj));
  return obj;
}
assertEquals("[object Object]", toString.call(x()));

function y() {
  let obj = { foo: "bar" };
  Object.defineProperty(obj, "foo", {
    get: function () {}
  });
  obj.toJSON = 42;
  obj.__proto__ = new Proxy([], {});
  assertFalse(__native_HasFastProperties(obj));
  return obj;
}
assertEquals("[object Object]", toString.call(y()));
