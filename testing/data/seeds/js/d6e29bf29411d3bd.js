var n;

function Ctor() {
  try { } catch (e) {}
  n = new Set();
}

function Check() {
  n.xyz = 0x826852f4;
}

__native_PrepareFunctionForOptimization(Ctor);
Ctor();
Ctor();
__native_OptimizeFunctionOnNextCall(Ctor);
Ctor();

__native_PrepareFunctionForOptimization(Check);
Check();
Check();
__native_OptimizeFunctionOnNextCall(Check);
Check();

Ctor();
Check();

parseInt('AAAAAAAA');
