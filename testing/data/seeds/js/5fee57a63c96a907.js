function f(x) {
  x++; // Making sure that {x} has a Float64 alternative
  let phi = x ? 0 : x; // Creating a Phi whose inputs are Smi and Float64
  const obj = { "d" : phi }; // Storing the Phi in a Smi field, which will
                             // insert a CheckSmi
  --phi; // Using the Smi as an Int32, which will insert a UnsafeSmiUntag
}

__native_PrepareFunctionForOptimization(f);
f(1.5);
__native_OptimizeMaglevOnNextCall(f);
f(1.5);
