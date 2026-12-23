let x = 0;

function foo(a) {
  eval();
  x = a;
}

assertEquals(undefined, foo());
assertEquals(undefined, foo());
