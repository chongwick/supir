function foo() {
  Object.defineProperty({}, undefined, { set: function () {} });
  obj = {};
  Object.defineProperty(obj, undefined, { get: function () {} });
  obj.x = 0;
  obj.y = 0;
  obj[Symbol.toStringTag] = "foo";
}
foo();
assertEquals('[object foo]', obj.toString());
foo();
assertEquals('[object foo]', obj.toString());
