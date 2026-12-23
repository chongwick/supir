function get_obj() {
  // Useless stuff to increase bytecode size so that `get_obj` gets inlined
  // after `update`.
  let v = 1;
  v+v+v+v+v+v+v+v+v+v+v+v+v;

  return { e : {} }
}

const unused = { a: 4.2 };

function update(o) {
  const local_obj = {
    a: 42
  };
  local_obj.a = 42;
  o.a = NaN;
}

function test() {
  const obj = get_obj();
  update(obj);
}

__native_PrepareFunctionForOptimization(get_obj);
__native_PrepareFunctionForOptimization(update);
__native_PrepareFunctionForOptimization(test);
test();
test();

__native_OptimizeFunctionOnNextCall(test);
test();
