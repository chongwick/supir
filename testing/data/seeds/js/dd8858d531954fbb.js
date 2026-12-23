for (var i = 0; i < 5; i++) Math.max(0, 0);
Math.max(0, 0);

var r = Math.max(-0, -0);
assertEquals(-Infinity, 1 / r);
