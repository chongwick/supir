var global = /./g;
global.lastIndex = { valueOf: function() { assertUnreachable(); } };
assertEquals("X", "x".replace(global, function(a) { return "X"; }));
assertEquals(0, global.lastIndex);
