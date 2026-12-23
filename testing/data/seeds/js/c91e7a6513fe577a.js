function test(api) {
  function f() {
    try {
      // induce a stack overflow
      f();
    } catch(e) {
      // this might result in even more stack overflows
      api();
    }
  }
  f();
}

test((      function (){}).constructor); // Function
test((      function*(){}).constructor); // GeneratorFunction
test((async function (){}).constructor); // AsyncFunction
