var runTest = function() {
  var initial_P = 'prototype';
  var P = initial_P;
  var H = 'hasOwnProperty';

  var f = function() {};

  function prototypeTest(change_index) {
    for (var i = 0; i < 10; i++) {
      var property = f[P];
      if (i <= change_index) {
        assertEquals(f.prototype, property);
      } else {
        assertEquals(f.hasOwnProperty, property);
      }
      if (i == change_index) P = H;
    }
    P = initial_P;
  }

  for (var i = 0; i < 10; i++) prototypeTest(i);

  f.prototype = 43;

  for (var i = 0; i < 10; i++) prototypeTest(i);
}

runTest();

// ----------------------------------------------------------------------
// Array length accessor.
// ----------------------------------------------------------------------
runTest = function() {
  var initial_L = 'length';
  var L = initial_L;
  var zero = '0';

  var a = new Array(10);

  function arrayLengthTest(change_index) {
    for (var i = 0; i < 10; i++) {
      var l = a[L];
      if (i <= change_index) {
        assertEquals(10, l);
      } else {
        assertEquals(undefined, l);
      }
      if (i == change_index) L = zero;
    }
    L = initial_L;
  }

  for (var i = 0; i < 10; i++) arrayLengthTest(i);
}

runTest();

// ----------------------------------------------------------------------
// String length accessor.
// ----------------------------------------------------------------------
runTest = function() {
  var initial_L = 'length';
  var L = initial_L;
  var zero = '0';

  var s = "asdf"

  function stringLengthTest(change_index) {
    for (var i = 0; i < 10; i++) {
      var l = s[L];
      if (i <= change_index) {
        assertEquals(4, l);
      } else {
        assertEquals('a', l);
      }
      if (i == change_index) L = zero;
    }
    L = initial_L;
  }

  for (var i = 0; i < 10; i++) stringLengthTest(i);
}

runTest();

// ----------------------------------------------------------------------
// Field access.
// ----------------------------------------------------------------------
runTest = function() {
  var o = { x: 42, y: 43 }

  var initial_X = 'x';
  var X = initial_X;
  var Y = 'y';

  function fieldTest(change_index) {
    for (var i = 0; i < 10; i++) {
      var property = o[X];
      if (i <= change_index) {
        assertEquals(42, property);
      } else {
        assertEquals(43, property);
      }
      if (i == change_index) X = Y;
    }
    X = initial_X;
  };

  for (var i = 0; i < 10; i++) fieldTest(i);
}

runTest();


// ----------------------------------------------------------------------
// Indexed access.
// ----------------------------------------------------------------------
runTest = function() {
  var o = [ 42, 43 ];

  function test(o) {
    var initial_X = 0;
    var X = initial_X;
    var Y = 1;

    function fieldTest(change_index) {
      for (var i = 0; i < 10; i++) {
        var property = o[X];
        if (i <= change_index) {
          assertEquals(42, property);
        } else {
          assertEquals(43, property);
        }
        if (i == change_index) X = Y;
      }
      X = initial_X;
    };

    for (var i = 0; i < 10; i++) fieldTest(i);
  }
  test(o);

  // Non-extensible
  var b =  Object.preventExtensions(o);
  test(b);

  // Sealed
  var c =  Object.seal(o);
  test(c);

  // Frozen
  var d =  Object.freeze(o);
  test(d);
}

runTest();

// ----------------------------------------------------------------------
// Indexed access for packed/holey elements
// ----------------------------------------------------------------------
runTest = function() {
  var o = [ 'a', 43 ];

  function test(o, holey=false) {
    var initial_X = 0;
    var X = initial_X;
    var Y = 1;

    function fieldTest(change_index) {
      for (var i = 0; i < 10; i++) {
        var property = o[X];
        if (i <= change_index) {
          if (holey) {
            assertEquals(undefined, property);
          } else {
            assertEquals('a', property);
          }
        } else {
          if (holey) {
            assertEquals('a', property);
          }
          else {
            assertEquals(43, property);
          }
        }
        if (i == change_index) X = Y;
      }
      X = initial_X;
    };

    for (var i = 0; i < 10; i++) fieldTest(i);
  }
  test(o);

  // Packed
  // Non-extensible
  var b =  Object.preventExtensions(o);
  test(b);

  // Sealed
  var c =  Object.seal(o);
  test(c);

  // Frozen
  var d =  Object.freeze(o);
  test(d);

  // Holey
  // Non-extensible
  o = [, 'a'];
  var b =  Object.preventExtensions(o);
  test(b, true);

  // Sealed
  var c =  Object.seal(o);
  test(c, true);

  // Frozen
  var d =  Object.freeze(o);
  test(d, true);
}

runTest();


// ----------------------------------------------------------------------
// Constant function access.
// ----------------------------------------------------------------------
runTest = function() {
  function fun() { };

  var o = new Object();
  o.f = fun;
  o.x = 42;

  var initial_F = 'f';
  var F = initial_F;
  var X = 'x'

  function constantFunctionTest(change_index) {
    for (var i = 0; i < 10; i++) {
      var property = o[F];
      if (i <= change_index) {
        assertEquals(fun, property);
      } else {
        assertEquals(42, property);
      }
      if (i == change_index) F = X;
    }
    F = initial_F;
  };

  for (var i = 0; i < 10; i++) constantFunctionTest(i);
}

runTest();

// ----------------------------------------------------------------------
// Keyed store field.
// ----------------------------------------------------------------------

runTest = function() {
  var o = { x: 42, y: 43 }

  var initial_X = 'x';
  var X = initial_X;
  var Y = 'y';

  function fieldTest(change_index) {
    for (var i = 0; i < 10; i++) {
      o[X] = X;
      var property = o[X];
      if (i <= change_index) {
        assertEquals('x', property);
      } else {
        assertEquals('y', property);
      }
      if (i == change_index) X = Y;
    }
    X = initial_X;
  };

  for (var i = 0; i < 10; i++) fieldTest(i);
}

runTest();

// ----------------------------------------------------------------------
// Mixed named property and element keyed store with TypedArray prototype.
// ----------------------------------------------------------------------
(function() {
  function keyedStore(obj, key, val) {
    obj[key] = val;
  }

  const arrWithTypedArrayProto = [10];
  Object.setPrototypeOf(arrWithTypedArrayProto, new Int32Array(1));

  // First record a named property store on arrWithTypedArrayProto (which skips
  // MayHaveTypedArrayInPrototypeChain in StoreIC), then perform an out-of-bounds
  // element store on a normal array. UpdateStoreElement must transition the
  // mixed property/element IC to MEGAMORPHIC rather than installing a fast
  // growing element handler for arrWithTypedArrayProto's map.
  keyedStore(arrWithTypedArrayProto, "prop", 1);
  keyedStore([10], 1, 2);
  keyedStore(arrWithTypedArrayProto, 1, 99);
  assertEquals(undefined, arrWithTypedArrayProto[1]);
  assertEquals(1, arrWithTypedArrayProto.length);
})();
