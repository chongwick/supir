(function TestPackedDoubleToPackedObject() {
  function make() {
    return [1.1, 2.2];
  }
  __native_PrepareFunctionForOptimization(make);

  // First call goes through Runtime_CreateArrayLiteral -> DeepCopy.
  let a = make();
  assertTrue(__native_HasDoubleElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  a[0] = 'obj';
  assertTrue(__native_HasObjectElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  let b = make();
  assertTrue(__native_HasObjectElements(b));
  assertTrue(__native_HasFastPackedElements(b));

  __native_OptimizeFunctionOnNextCall(make);
  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasFastPackedElements(c));
})();

(function TestPackedDoubleToHoleyDouble() {
  function make() {
    return [1.1, 2.2];
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasDoubleElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  a[5] = 3.3;
  assertTrue(__native_HasDoubleElements(a));
  assertTrue(__native_HasHoleyElements(a));

  let b = make();
  assertTrue(__native_HasDoubleElements(b));
  assertTrue(__native_HasHoleyElements(b));

  __native_OptimizeFunctionOnNextCall(make);
  let c = make();
  assertTrue(__native_HasDoubleElements(c));
  assertTrue(__native_HasHoleyElements(c));
})();

(function TestHoleyDoubleToHoleyObject() {
  function make() {
    return [1.1, , 2.2];
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasDoubleElements(a));
  assertTrue(__native_HasHoleyElements(a));

  a[0] = 'obj';
  assertTrue(__native_HasObjectElements(a));
  assertTrue(__native_HasHoleyElements(a));

  let b = make();
  assertTrue(__native_HasObjectElements(b));
  assertTrue(__native_HasHoleyElements(b));

  __native_OptimizeFunctionOnNextCall(make);
  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasHoleyElements(c));
})();

(function TestPackedObjectToHoleyObject() {
  function make() {
    return ['a', 'b'];
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasObjectElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  a[5] = 'c';
  assertTrue(__native_HasObjectElements(a));
  assertTrue(__native_HasHoleyElements(a));

  let b = make();
  assertTrue(__native_HasObjectElements(b));
  assertTrue(__native_HasHoleyElements(b));

  __native_OptimizeFunctionOnNextCall(make);
  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasHoleyElements(c));
})();

(function TestPackedSmiToDoubleToObject() {
  function make() {
    return [1, 2];
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasSmiElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  a[0] = 1.5;
  let b = make();
  assertTrue(__native_HasDoubleElements(b));
  assertTrue(__native_HasFastPackedElements(b));

  b[0] = 'obj';
  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasFastPackedElements(c));

  __native_OptimizeFunctionOnNextCall(make);
  let d = make();
  assertTrue(__native_HasObjectElements(d));
  assertTrue(__native_HasFastPackedElements(d));
})();

(function TestNestedArrayAndObjectLiterals() {
  function makeNested() {
    return {
      double_arr: [1.1, 2.2],
      obj_arr: ['a', 'b'],
      deep_arr: [[[[1.1, 2.2]]]],
    };
  }
  __native_PrepareFunctionForOptimization(makeNested);

  let a = makeNested();
  assertTrue(__native_HasDoubleElements(a.double_arr));
  assertTrue(__native_HasFastPackedElements(a.double_arr));
  assertTrue(__native_HasObjectElements(a.obj_arr));
  assertTrue(__native_HasFastPackedElements(a.obj_arr));
  assertTrue(__native_HasDoubleElements(a.deep_arr[0][0][0]));
  assertTrue(__native_HasFastPackedElements(a.deep_arr[0][0][0]));

  a.double_arr[0] = 'obj';
  a.obj_arr[5] = 'c';
  a.deep_arr[0][0][0][0] = 'obj';

  let b = makeNested();
  assertTrue(__native_HasObjectElements(b.double_arr));
  assertTrue(__native_HasFastPackedElements(b.double_arr));
  assertTrue(__native_HasObjectElements(b.obj_arr));
  assertTrue(__native_HasHoleyElements(b.obj_arr));
  assertTrue(__native_HasObjectElements(b.deep_arr[0][0][0]));
  assertTrue(__native_HasFastPackedElements(b.deep_arr[0][0][0]));

  // Also test transitioning a nested array on a subsequent call that goes
  // through runtime deep copy.
  b.deep_arr[0][0][0][5] = 'holey';
  let c = makeNested();
  assertTrue(__native_HasObjectElements(c.deep_arr[0][0][0]));
  assertTrue(__native_HasHoleyElements(c.deep_arr[0][0][0]));
})();

(function TestDeoptOnPackedDoubleBoilerplateTransition() {
  function make() {
    return [1.1, 2.2];
  }
  __native_PrepareFunctionForOptimization(make);

  // Allocate before optimization so `a` is tracked in the AllocationSiteCache.
  let a = make();
  make();
  __native_OptimizeFunctionOnNextCall(make);
  let b = make();
  assertTrue(__native_HasDoubleElements(b));
  assertTrue(__native_HasFastPackedElements(b));

  // Transitioning `a` from PACKED_DOUBLE_ELEMENTS to PACKED_ELEMENTS updates
  // the AllocationSite boilerplate and must deoptimize `make`.
  a[0] = 'obj';
  assertUnoptimized(make);

  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasFastPackedElements(c));
})();

(function TestDeoptOnPackedObjectBoilerplateTransition() {
  function make() {
    return ['a', 'b'];
  }
  __native_PrepareFunctionForOptimization(make);

  // Allocate before optimization so `a` is tracked in the AllocationSiteCache.
  let a = make();
  make();
  __native_OptimizeFunctionOnNextCall(make);
  let b = make();
  assertTrue(__native_HasObjectElements(b));
  assertTrue(__native_HasFastPackedElements(b));

  // Transitioning `a` from PACKED_ELEMENTS to HOLEY_ELEMENTS updates the
  // AllocationSite boilerplate and must deoptimize `make`.
  a[5] = 'c';
  assertUnoptimized(make);

  let c = make();
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasHoleyElements(c));
})();

(function TestArrayConstructorNonSmiTransitionsAndDeopt() {
  function make() {
    return new Array();
  }
  __native_PrepareFunctionForOptimization(make);

  let a = make();
  assertTrue(__native_HasSmiElements(a));
  assertTrue(__native_HasFastPackedElements(a));

  // Transition PACKED_SMI_ELEMENTS -> PACKED_DOUBLE_ELEMENTS.
  a[0] = 1.5;
  let b = make();
  assertTrue(__native_HasDoubleElements(b));
  assertTrue(__native_HasFastPackedElements(b));

  __native_OptimizeFunctionOnNextCall(make);
  let c = make();
  assertTrue(__native_HasDoubleElements(c));
  assertTrue(__native_HasFastPackedElements(c));

  // `b` was allocated before optimization when the site had
  // PACKED_DOUBLE_ELEMENTS; transitioning `b` to PACKED_ELEMENTS must update
  // the site and deoptimize `make`.
  b[0] = 'obj';
  assertUnoptimized(make);

  let d = make();
  assertTrue(__native_HasObjectElements(d));
  assertTrue(__native_HasFastPackedElements(d));
})();
