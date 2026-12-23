async function __f_3() {
  return await __f_4();
}
async function __f_4() {
  await x.then();
  throw new Error();
};
__native_PrepareFunctionForOptimization(__f_4);
async function __f_5(f) {
  try {
    await f();
  } catch (e) {
  }
}
(async () => {
  ;
  __native_OptimizeFunctionOnNextCall(__f_4);
  await __f_5(__f_3);
})();
