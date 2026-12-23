assertThrows(function () {
  Object.freeze(new Int8Array(1))
});

assertThrows(function() {
  "use strict";
  const v = 42;
  v += 1;
});
