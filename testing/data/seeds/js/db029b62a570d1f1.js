try {
  Object.defineProperties({}, null);
} catch(e) {
  assertTrue(/null to object/.test(e));
}

// Try defining with null as object
try {
  Object.defineProperties(null, {});
} catch(e) {
  assertTrue(/called on non-object/.test(e));
}


var desc = {foo: {value: 10}, bar: {get: function() {return 42; }}};
var obj = {};
// Check that we actually get the object back as returnvalue
var x = Object.defineProperties(obj, desc);

assertEquals(x.foo, 10);
assertEquals(x.bar, 42);


// Make sure that all property descriptors are calculated before any
// modifications are done.

var object = {};

assertThrows(function() {
    Object.defineProperties(object, {
      foo: { value: 1 },
      bar: { value: 2, get: function() { return 3; } }
    });
  }, TypeError);

assertEquals(undefined, object.foo);
assertEquals(undefined, object.bar);
