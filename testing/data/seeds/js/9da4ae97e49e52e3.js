let body = 'var sum = 0;\n';
for (let i = 0; i < 5500; i++) {
  body += `sum += o.p${i};\n`;
}
body += 'return sum;';

// Create the function with many unique property accesses
const f = new Function('o', body);

// Create an object with the properties
const obj = {};
for (let i = 0; i < 5500; i++) {
  obj['p' + i] = 1;
}

// Warm up the function
f(obj);
f(obj);

// Force Maglev compilation
__native_PrepareFunctionForOptimization(f);
f(obj);
__native_OptimizeMaglevOnNextCall(f);

try {
  f(obj);
} catch(e) {
  // Ignore error if it fails for other reasons
}
