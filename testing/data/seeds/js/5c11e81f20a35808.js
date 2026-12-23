function f0() {}

class C3 {
    toString() {
        try {
            Map();
        } catch(e10) {
        }
    }
}

const v11 = new C3();

function f12(c) {
  const v13 = `setMinutes${f0}valueOf`;
    const v15 = [];
    const v16 = v11.toString;
    Reflect.apply(v16, v13, v15);
}

__native_PrepareFunctionForOptimization(f12);
f12();
f12();

__native_OptimizeFunctionOnNextCall(f12);
f12();
