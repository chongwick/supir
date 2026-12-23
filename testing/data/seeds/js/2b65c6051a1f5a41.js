function SlowObject() {
  this.foo = 1;
  this.bar = 2;
  this.qux = 3;
  this.z = 4;
  delete this.qux;
  assertFalse(__native_HasFastProperties(this));
}
function SlowObjectWithBaz() {
  var o = new SlowObject();
  o.baz = 4;
  return o;
}

function Load(o) {
  return o.baz;
}

for (var i = 0; i < 10; i++) {
  var o1 = new SlowObject();
  var o2 = SlowObjectWithBaz();
  assertEquals(undefined, Load(o1));
  assertEquals(4, Load(o2));
}

// Test objects getting optimized as fast prototypes.

function SlowPrototype() {
  this.foo = 1;
}
SlowPrototype.prototype.bar = 2;
SlowPrototype.prototype.baz = 3;
SlowPrototype.prototype.z = 4;
delete SlowPrototype.prototype.baz;
assertFalse(__native_HasFastProperties(SlowPrototype.prototype));
var slow_proto = new SlowPrototype;
// ICs make prototypes fast.
function ic() { return slow_proto.bar; }
ic();
ic();
assertEquals(!__native_IsDictPrototypesEnabled(),
             __native_HasFastProperties(slow_proto.__proto__));

// Prototypes stay fast even after deleting properties.
assertEquals(!__native_IsDictPrototypesEnabled(),
             __native_HasFastProperties(SlowPrototype.prototype));
var fast_proto = new SlowPrototype();
assertEquals(!__native_IsDictPrototypesEnabled(),
             __native_HasFastProperties(SlowPrototype.prototype));
assertEquals(!__native_IsDictPrototypesEnabled(),
             __native_HasFastProperties(fast_proto.__proto__));


if (!__native_IsDictPrototypesEnabled()) {
  assertTrue(__native_HasFastProperties(SlowPrototype.prototype));
  assertTrue(__native_HasFastProperties(fast_proto.__proto__));
}
