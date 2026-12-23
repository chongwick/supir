function store_f64_to_smi_field(v) {
  return {some_unique_name_U5d8Xe: Math.floor((v + 0xffffffff) - 0xfffffffe)}
          .some_unique_name_U5d8Xe;
}

__native_PrepareFunctionForOptimization(store_f64_to_smi_field);
assertEquals(1, store_f64_to_smi_field(0));
assertEquals(2, store_f64_to_smi_field(1));
__native_OptimizeFunctionOnNextCall(store_f64_to_smi_field);
assertEquals(2, store_f64_to_smi_field(1));
assertOptimized(store_f64_to_smi_field);

// Won't fit in Smi anymore, which should trigger a deopt
assertEquals(0xffffffff+0xffffffff-0xfffffffe,
            store_f64_to_smi_field(0xffffffff));
assertUnoptimized(store_f64_to_smi_field);
