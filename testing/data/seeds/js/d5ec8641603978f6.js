var G = 42;

function f() {
  var v = G;
  var w = v >> 0;
  return w;
}

for(var i=0; i<10000; i++) f();

assertEquals(G, f());
G = 2000000000;
assertEquals(G, f());
