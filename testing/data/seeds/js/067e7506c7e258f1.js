function makeFun(n) {
  var source = "(function f" + n + "() { ";
  for (var i = 0; i < n; ++i) source += "var v" + i + "; ";
  source += "(function() { 0 ";
  for (var i = 0; i < n; ++i) source += "+ v" + i + " ";
  source += "})(); return { value: new.target }; })";
  return eval(source);
}

// Exercise fast case.
var a = makeFun(4);
assertEquals(a, new a().value);
assertEquals(undefined, a().value);

// Exercise slow case.
var b = makeFun(128);
assertEquals(b, new b().value);
assertEquals(undefined, b().value);
