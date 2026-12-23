function Module() {
  "use asm";
  function f() {
   var i = (140737463189505);
   do {
    i = i + i | 0;
    x = undefined + i | 0;
   } while (!i);
  }
  return { f: f };
}

Module().f();
