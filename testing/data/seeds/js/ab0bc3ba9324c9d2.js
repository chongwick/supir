'use strict';
for (let i = function f() {}; !i;);
  // Trigger OSR.
for (var i = 0; i < 1000000; i++);
