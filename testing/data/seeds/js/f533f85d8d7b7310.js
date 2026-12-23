function probe(arr) {
  Object.setPrototypeOf(arr, new Proxy(Object.getPrototypeOf(arr), {
    get(t, p) { return Reflect.get(t, p); }
  }));
}

function main() {
  for (let i = 0; i < 50; i++) {
    const arr = [i];
    probe(arr);
    function f() {
      const o = { __proto__: arr };
      o.keys();
      return o;
    }
    const o = f();
    o.keys();
    o.keys();
    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(main);
main();
