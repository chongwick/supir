const main = new Function(
  'const fn = () => {};\n' +
  'const f1 = () => {\n' +
  '  __native_PrepareFunctionForOptimization(fn);\n' +
  '  fn();\n'.repeat(49) +
  '};\n' +
  'return function main(prep) {\n' +
  '  if (prep) {\n' +
  '    __native_PrepareFunctionForOptimization(f1);\n' +
  '    f1();\n' +
  '    return;\n' +
  '  }\n' +
  '  f1();\n'.repeat(1340) +
  '};'
)();

__native_PrepareFunctionForOptimization(main);
main(true);
main(false);

__native_OptimizeFunctionOnNextCall(main);
assertEquals(undefined, main(false));
