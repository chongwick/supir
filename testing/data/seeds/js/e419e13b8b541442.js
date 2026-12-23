function make() {
  let a = new Array(3);
  a[0] = 1;
  return a;
}

function transition_elements_and_add_prop(a, v) {
  a[0] = 1;
  a[0] = v;
  __native_MajorGCForCompilerTesting();
  a.prop = 1;
  return a;
}

__native_PrepareFunctionForOptimization(make);
__native_PrepareFunctionForOptimization(transition_elements_and_add_prop);
for (let i = 0; i < 3; i++) {
  let a = make();
  __native_MajorGCForCompilerTesting();
  transition_elements_and_add_prop(a, i);
  let b = make();
  __native_MajorGCForCompilerTesting();
  transition_elements_and_add_prop(b, { k: i });
}

__native_OptimizeFunctionOnNextCall(transition_elements_and_add_prop);
let a = make();
__native_MajorGCForCompilerTesting();
let res = transition_elements_and_add_prop(a, { k: 99 });
assertEquals(99, res[0].k);
assertEquals(1, res.prop);
