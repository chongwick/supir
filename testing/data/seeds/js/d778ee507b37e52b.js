let o1 = { a: 1, b: 0 };
let o2 = { a: 2, b: 0 };
assertTrue(__native_HaveSameMap(o1, o2));
assertTrue(__native_HasOwnConstDataProperty(o1, "a"));
assertTrue(__native_HasOwnConstDataProperty(o1, "b"));

Object.defineProperty(o1, "b", {
  value: 4.2, enumerable: true, configurable: true, writable: true,
});
assertFalse(__native_HaveSameMap(o1, o2));
assertTrue(__native_HasOwnConstDataProperty(o1, "a"));
assertFalse(__native_HasOwnConstDataProperty(o1, "b"));
assertTrue(__native_HasOwnConstDataProperty(o2, "a"));
assertTrue(__native_HasOwnConstDataProperty(o2, "b"));

let o3 = { a: "foo", b: 0 };
assertFalse(__native_HaveSameMap(o2, o3));
assertTrue(__native_HasOwnConstDataProperty(o3, "a"));
assertFalse(__native_HasOwnConstDataProperty(o3, "b"));

Object.defineProperty(o2, "a", {
  value:2, enumerable: false, configurable: true, writable: true,
});
assertTrue(__native_HasOwnConstDataProperty(o1, "a"));
assertFalse(__native_HasOwnConstDataProperty(o1, "b"));
assertTrue(__native_HasOwnConstDataProperty(o3, "a"));
assertFalse(__native_HasOwnConstDataProperty(o3, "b"));

assertFalse(__native_HasOwnConstDataProperty(o2, "a"));
assertTrue(__native_HasOwnConstDataProperty(o2, "b"));
