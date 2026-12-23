(function* (name = (eval(foo), foo, prototype)) { });

// Simpler repro.
(function (name = (foo, bar, baz) ) { });

// A test which uses the value of the n-ary operation.
(function (param = (0, 1, 2)) { assertEquals(2, param); })();
