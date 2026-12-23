function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

function foo(iterable) {
  let results = [];
  for (let x of iterable) {
    process(results, x);
  }
  return results;
}

function custom_next() {
  if (this.count === undefined) this.count = 0;
  if (this.count >= 1) return { done: true };
  this.count++;
  return { value: 100, done: false };
}

function create_iterator() {
  let it = [1, 2, 3][Symbol.iterator]();
  it.next = custom_next;
  return it;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals([100], foo(create_iterator()));
assertNotMaglevved(foo);

assertEquals([100], foo(create_iterator()));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals([100], foo(create_iterator()));

assertMaglevved(foo);
