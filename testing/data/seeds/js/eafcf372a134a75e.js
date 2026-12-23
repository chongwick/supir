const v1 = {};

function f2() {
  for (let i4 = 1;
       i4 > -1;
       (() => {
         const v10 = this.version;
         v10.h = v10;
         i4 = i4 - 2;
       })()) {
         v1.c &= i4;
       }
}

__native_PrepareFunctionForOptimization(f2);
f2();
__native_OptimizeFunctionOnNextCall(f2);
f2();
