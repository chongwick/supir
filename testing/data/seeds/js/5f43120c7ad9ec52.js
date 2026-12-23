var body =
  "function bar1(  )  {" +
  "  var i = 35;       " +
  "  while (i-- > 31) {" +
  "    __native_OptimizeOsr(); " +
  "    j = 9;          " +
  "    __native_PrepareFunctionForOptimization(bar1); " +
  "    while (j-- > 7);" +
  "  }                 " +
  "  return i;         " +
  "}";

function gen() {
  return eval("(" + body + ")");
}

var f = gen();
__native_PrepareFunctionForOptimization(f);
f();
