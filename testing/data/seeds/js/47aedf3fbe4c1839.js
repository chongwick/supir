let a = [0, 1, 2, 3, 4];

function empty() {}

function f(p) {
  a.pop(Reflect.construct(empty, arguments, p));
}

let p = new Proxy(Object, {
    get: () => (a[0] = 1.1, Object.prototype)
});

function main(p) {
  f(p);
}

__native_PrepareFunctionForOptimization(empty);
__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(main);

main(empty);
main(empty);
__native_OptimizeFunctionOnNextCall(main);
main(p);
