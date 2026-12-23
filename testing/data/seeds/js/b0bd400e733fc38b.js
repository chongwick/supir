function push_arr(arr, x, y) {
  arr.push(x, y);
}

__native_PrepareFunctionForOptimization(push_arr);
let smi_arr = [1, /*hole*/, 2];
let obj_arr = [ {}, /*hole*/, "ab" ];
push_arr(smi_arr, 42, 43);
assertEquals([1, /*hole*/, 2, 42, 43], smi_arr);
push_arr(obj_arr, [], "c");
assertEquals([{}, /*hole*/, "ab", [], "c"], obj_arr);
// Feedback collection of some transitions is a bit buggy, so re-running
// feedback collection once more.
smi_arr = [1, /*hole*/, 2];
obj_arr = [ {}, /*hole*/, "ab" ];
push_arr(smi_arr, 42, 43);
assertEquals([1, /*hole*/, 2, 42, 43], smi_arr);
push_arr(obj_arr, [], "c");
assertEquals([{}, /*hole*/, "ab", [], "c"], obj_arr);

__native_OptimizeFunctionOnNextCall(push_arr);
smi_arr = [1, /*hole*/, 2];
obj_arr = [ {}, /*hole*/, "ab" ];
push_arr(smi_arr, 42, 43);
assertEquals([1, /*hole*/, 2, 42, 43], smi_arr);
push_arr(obj_arr, [], "c");
assertEquals([{}, /*hole*/, "ab", [], "c"], obj_arr);

// Storing a non-smi into a Smi array transitions it in-place without deopting.
smi_arr = [1, /*hole*/, 2];
push_arr(smi_arr, 17, "x");
assertEquals([1, /*hole*/, 2, 17, "x"], smi_arr);
assertTrue(__native_HasObjectElements(smi_arr));
assertTrue(__native_HasHoleyElements(smi_arr));
assertOptimized(push_arr);
