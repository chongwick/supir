"use strict";
function f() {
  try {
    try {
       eval('--');
    } catch (e) { }
  } catch(e) { }
  try {
    function get() { }
    dummy = {};
  } catch(e) {"Caught: " + e; }
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
