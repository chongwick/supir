function create_regexp_lit() {
  return /abc/;
}

__native_PrepareFunctionForOptimization(create_regexp_lit);
assertEquals(/abc/, create_regexp_lit());
assertEquals(/abc/, create_regexp_lit());
__native_OptimizeFunctionOnNextCall(create_regexp_lit);
assertEquals(/abc/, create_regexp_lit());
assertOptimized(create_regexp_lit);
