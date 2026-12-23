function Super() {
}


function Sub() {
}


function AddProps(obj) {
  for (var i = 0; i < 26; i++) {
    obj["x" + i] = 0;
  }
}
__native_EnsureFeedbackVectorForFunction(AddProps);


function DoProtoMagic(proto, set__proto__) {
  var receiver;
  if (set__proto__) {
    receiver = new Sub();
    receiver.__proto__ = proto;
  } else {
    Sub.prototype = proto;
    // Need to instantiate Sub to mark .prototype as prototype. Make sure the
    // instantiated object is used so that the allocation is not optimized away.
    receiver = new Sub();
  }
  // Prototypes are made fast when ICs encounter them.
  function ic() { return typeof receiver.foo; }
  __native_EnsureFeedbackVectorForFunction(ic);
  ic();
  ic();
}
__native_EnsureFeedbackVectorForFunction(DoProtoMagic);


function test(use_new, add_first, set__proto__) {
  var proto = use_new ? new Super() : {};

  // New object is fast.
  assertTrue(__native_HasFastProperties(proto));

  if (add_first) {
    AddProps(proto);
    // Adding this many properties makes it slow.
    assertFalse(__native_HasFastProperties(proto));
    DoProtoMagic(proto, set__proto__);
    // Making it a prototype makes it fast again.
    assertEquals(!__native_IsDictPrototypesEnabled(),
                 __native_HasFastProperties(proto));
  } else {
    DoProtoMagic(proto, set__proto__);
    // Still fast
    assertEquals(!__native_IsDictPrototypesEnabled(),
                 __native_HasFastProperties(proto));
    AddProps(proto);
    assertEquals(!__native_IsDictPrototypesEnabled(),
                 __native_HasFastProperties(proto));
  }
  return proto;
}
__native_EnsureFeedbackVectorForFunction(test);

// This test fails easily if gc happens at the wrong time.
gc();

function test_fast_prototype() {
  for (var i = 0; i < 4; i++) {
    var set__proto__ = ((i & 1) != 0);
    var use_new = ((i & 2) != 0);

    test(use_new, true, set__proto__);
    test(use_new, false, set__proto__);
  }


  var x = {a: 1, b: 2, c: 3};
  var o = { __proto__: x };
  assertFalse(__native_HasFastProperties(x));
  for (key in x) {
    assertTrue(key == 'a');
    break;
  }
  if (!__native_IsDictPrototypesEnabled())
    assertTrue(__native_HasFastProperties(x));
  delete x.b;
  for (key in x) {
    assertTrue(key == 'a');
    break;
  }

  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(x));
  x.d = 4;
  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(x));
  for (key in x) {
    assertTrue(key == 'a');
    break;
  }
}
__native_EnsureFeedbackVectorForFunction(test_fast_prototype);
test_fast_prototype();
