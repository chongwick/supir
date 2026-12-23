'use strict';
for (let i in [1, 2, 3]) { function f() {} }
// Trigger OSR.
for (var i = 0; i < 1000000; i++);
