function TestAccessorWrapping(primitive) {
  var prototype = Object.getPrototypeOf(Object(primitive))
  // Check that strict mode passes unwrapped this value.
  var strict_type = typeof primitive;
  Object.defineProperty(prototype, "strict", {
    get: function() { "use strict"; assertSame(strict_type, typeof this); },
    set: function() { "use strict"; assertSame(strict_type, typeof this); }
  });
  primitive.strict = primitive.strict;
  // Check that non-strict mode passes wrapped this value.
  var sloppy_type = typeof Object(primitive);
  Object.defineProperty(prototype, "sloppy", {
    get: function() { assertSame(sloppy_type, typeof this); },
    set: function() { assertSame(sloppy_type, typeof this); }
  });
  primitive.sloppy = primitive.sloppy;
}

TestAccessorWrapping(true);
TestAccessorWrapping(0);
TestAccessorWrapping({});
TestAccessorWrapping("");
