(function TestSloppyMode() {
  var o = {
    eval() {
      return 1;
    },
    arguments() {
      return 2;
    },
  };

  assertEquals(1, o.eval());
  assertEquals(2, o.arguments());
})();

(function TestStrictMode() {
  'use strict';

  var o = {
    eval() {
      return 1;
    },
    arguments() {
      return 2;
    },
  };

  assertEquals(1, o.eval());
  assertEquals(2, o.arguments());
})();
