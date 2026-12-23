(function simple_test() {
  function fib(n) {
    return n < 2 ? n : fib(n - 1) + fib(n - 2);
  }

  // Call a number of times to trigger optimization.
  for (let i = 0; i < 100; ++i) {
    fib(8);
  }
})();

(function test_asm() {
  function asm() {
    'use asm';
    function f() {}
    return f;
  }

  var m = asm();
})();
