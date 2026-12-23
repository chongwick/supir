function* g(h) {
  return yield* h;
}

var f = Object.getPrototypeOf(function*(){}).prototype;
var t = f.throw;
const h = (function*(){})();
h.next = function () { return { }; };
const x = g(h);
x.next();
delete f.throw;

try {
  t.bind(x)();
} catch (e) {}

__native_PrepareFunctionForOptimization(g);
g();
__native_OptimizeFunctionOnNextCall(g);
g();
