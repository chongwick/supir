__v_0 = new Proxy({}, {getOwnPropertyDescriptor:  {  }});

function __f_0() {
  throw 5;
}
function __f_1() {
  try {
    with ({ __v_6 : __v_0 + 42 }) {
      __f_0();
    }
  } catch(e) {
  }
}

__native_PrepareFunctionForOptimization(__f_1);
__f_1();
__f_1();
__native_OptimizeFunctionOnNextCall(__f_1);
__f_1();
