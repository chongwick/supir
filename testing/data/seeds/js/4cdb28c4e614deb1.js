function f() {}
function g() {
  f.prototype = undefined;
  f();
  new f();
}

// Do not use %OptimizeFunctionOnNextCall here, this particular bug needs
// to trigger truly concurrent compilation.
for (let i = 0; i < 10000; i++) g();
