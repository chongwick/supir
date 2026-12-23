(function() {
  "use strict";
  function f() {
    for (let i = 0; i < 5; ++i) {
      function g() { return i }
    }
  }
  f();
})();
